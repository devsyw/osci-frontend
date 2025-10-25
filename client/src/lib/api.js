// const API_BASE_URL = 'http://43.201.36.232:8080';
const API_BASE_URL = 'http://localhost:8080';
export async function fetchResumeData() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/resumes`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data[0] : data;
  } catch (error) {
    console.error('Failed to fetch resume data:', error);
    throw error;
  }
}

export async function checkServerHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/`, {
      method: 'GET',
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}
