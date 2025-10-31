const HUGGINGFACE_API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY

export const generateRoadmap = async (goal) => {
  const prompt = `Generate a 5-step learning roadmap for someone who wants to: ${goal}

For each step, provide:
- title: A clear step name
- description: Brief explanation (1-2 sentences)
- duration: Estimated time (e.g., "2 weeks")
- resource: A free learning resource URL

Format as JSON with this structure:
{
  "steps": [
    {
      "title": "Step name",
      "description": "What to learn",
      "duration": "Time estimate",
      "resource": "https://example.com"
    }
  ]
}`

  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 1000,
            temperature: 0.7,
            return_full_text: false
          }
        })
      }
    )

    if (!response.ok) {
      throw new Error('Failed to generate roadmap')
    }

    const result = await response.json()
    let generatedText = result[0]?.generated_text || ''

    try {
      const jsonMatch = generatedText.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error('Failed to parse AI response, using fallback')
    }

    return createFallbackRoadmap(goal)
  } catch (error) {
    console.error('Error generating roadmap:', error)
    return createFallbackRoadmap(goal)
  }
}

const createFallbackRoadmap = (goal) => {
  return {
    steps: [
      {
        title: "Fundamentals & Foundation",
        description: `Learn the basic concepts and terminology related to ${goal}. Build a strong foundation.`,
        duration: "2-3 weeks",
        resource: "https://www.freecodecamp.org"
      },
      {
        title: "Core Concepts & Theory",
        description: "Dive deeper into the main theories and principles. Understand how things work.",
        duration: "3-4 weeks",
        resource: "https://www.coursera.org"
      },
      {
        title: "Hands-on Practice",
        description: "Apply what you've learned through practical exercises and small projects.",
        duration: "4-6 weeks",
        resource: "https://www.github.com"
      },
      {
        title: "Build Real Projects",
        description: "Create portfolio-worthy projects that demonstrate your skills.",
        duration: "6-8 weeks",
        resource: "https://www.youtube.com"
      },
      {
        title: "Advanced Topics & Specialization",
        description: "Explore advanced concepts and specialize in areas that interest you most.",
        duration: "Ongoing",
        resource: "https://www.udemy.com"
      }
    ]
  }
}
