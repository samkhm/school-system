export const formatPhone = (phone: string): { valid: boolean; value?: string; error?: string } => {
    const trimmed = phone.trim()
  
    // Reject +254
    if (trimmed.startsWith("+254")) {
      return { valid: false, error: "Use 07 or 01 format, not +254" }
    }
  
    // Must be digits only
    if (!/^\d+$/.test(trimmed)) {
      return { valid: false, error: "Phone must contain only numbers" }
    }
  
    // Must be exactly 10 digits
    if (trimmed.length !== 10) {
      return { valid: false, error: "Phone must be 10 digits" }
    }
  
    // Must start with 07 or 01
    if (!trimmed.startsWith("07") && !trimmed.startsWith("01")) {
      return { valid: false, error: "Phone must start with 07 or 01" }
    }
  
    // Convert to 254 format
    const formatted = "254" + trimmed.slice(1)
  
    return { valid: true, value: formatted }
  }

  export const namesChecker = (
    name: string
  ): { valid: boolean; value?: string; error?: string } => {
    const trimmed = name.trim()
  
    if (!trimmed) {
      return { valid: false, error: "Name is required" }
    }
  
    // Only letters and spaces
    if (!/^[A-Za-z\s]+$/.test(trimmed)) {
      return { valid: false, error: "Name must contain only letters" }
    }
  
    // Optional: normalize (capitalize each word)
    const formatted = trimmed
      .toLowerCase()
      .split(" ")
      .filter(Boolean)
      .map(word => word[0].toUpperCase() + word.slice(1))
      .join(" ")
  
    return { valid: true, value: formatted }
  }

  export const emailChecker = (
    email: string
  ): { valid: boolean; value?: string; error?: string } => {
    const trimmed = email.trim()
  
    if (!trimmed) {
      return { valid: false, error: "Email is required" }
    }
  
    // Standard email regex (practical, not overkill)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
    if (!emailRegex.test(trimmed)) {
      return { valid: false, error: "Invalid email address" }
    }
  
    return {
      valid: true,
      value: trimmed.toLowerCase()
    }
  }