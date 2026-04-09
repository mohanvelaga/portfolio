const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000"

export const sendContact = async (data) => {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error("Failed to send message")
  }

  return res.json()
}