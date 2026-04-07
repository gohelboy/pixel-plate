import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY)

/**
 * Sleep for specified milliseconds
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * Analyze a catalog or price-list image and extract line items using Gemini Vision
 * @param {string} imageBase64 - Base64 encoded image
 * @param {string} mimeType - MIME type of the image (e.g., 'image/jpeg', 'image/png')
 * @param {number} retries - Number of retry attempts (default: 3)
 * @returns {Promise<Array>} Array of items with name, description, and price
 */
export async function analyzeMenuImage(imageBase64, mimeType, retries = 3) {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error('GOOGLE_AI_API_KEY is not set')
    }

    // Use gemini-2.5-flash (stable model), fallback to gemini-1.5-pro if quota exceeded
    let modelName = 'gemini-2.5-flash'
    let lastError = null

    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName })

        const prompt = `Analyze this catalog, menu, or price-list image and extract all line items (products or services offered). Return a JSON array where each item has:
- name: string (item name, required)
- description: string (item description if available, otherwise empty string)
- price: number (price as a number, or null if not available)

Important:
- Return ONLY valid JSON, no markdown, no code blocks
- Extract ALL items visible in the image
- If price is not available, use null
- Keep descriptions concise

Format:
[
  {
    "name": "Item Name",
    "description": "Item description",
    "price": 12.99
  }
]`

        const result = await model.generateContent([
          {
            inlineData: {
              data: imageBase64,
              mimeType,
            },
          },
          { text: prompt },
        ])

        const response = result.response
        const text = response.text()

        // Clean the response (remove markdown code blocks if present)
        let cleanedText = text.trim()
        if (cleanedText.startsWith('```json')) {
          cleanedText = cleanedText.replace(/```json\n?/g, '').replace(/```\n?/g, '')
        } else if (cleanedText.startsWith('```')) {
          cleanedText = cleanedText.replace(/```\n?/g, '')
        }

        // Parse JSON
        const menuItems = JSON.parse(cleanedText)

        if (!Array.isArray(menuItems)) {
          throw new Error('Invalid response format: expected array')
        }

        // Validate and clean menu items
        return menuItems.map((item) => ({
          name: item.name || 'Unnamed Item',
          description: item.description || '',
          price: item.price !== null && item.price !== undefined ? parseFloat(item.price) : null,
        }))
      } catch (error) {
        lastError = error
        
        // Check if it's a quota/rate limit error
        const isQuotaError = error.message?.includes('429') || 
                            error.message?.includes('quota') || 
                            error.message?.includes('Quota exceeded') ||
                            error.message?.includes('rate limit')

        if (isQuotaError) {
          // If using gemini-2.5-flash and hit quota, try gemini-1.5-pro
          if (modelName === 'gemini-2.5-flash' && attempt === 0) {
            console.log('Quota exceeded for gemini-2.5-flash, trying gemini-1.5-pro...')
            modelName = 'gemini-1.5-pro'
            continue
          }

          // Extract retry delay from error if available
          const retryDelayMatch = error.message?.match(/retry in ([\d.]+)s/i)
          const retryDelay = retryDelayMatch ? parseFloat(retryDelayMatch[1]) * 1000 : (attempt + 1) * 2000

          if (attempt < retries - 1) {
            console.log(`Rate limit hit, retrying in ${retryDelay / 1000}s... (attempt ${attempt + 1}/${retries})`)
            await sleep(retryDelay)
            continue
          }
        }

        // If not a quota error or out of retries, throw
        throw error
      }
    }

    throw lastError || new Error('Failed to analyze menu after retries')
  } catch (error) {
    console.error('Error analyzing menu image:', error)
    
    // Provide user-friendly error messages
    if (error.message?.includes('429') || error.message?.includes('quota') || error.message?.includes('Quota exceeded')) {
      throw new Error('Google AI API quota exceeded. Please wait a moment and try again, or check your API usage limits at https://ai.dev/usage')
    }
    
    throw new Error(`Failed to analyze menu: ${error.message}`)
  }
}
