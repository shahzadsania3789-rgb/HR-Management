export async function apiFetch(
  url: string,
  options: RequestInit = {}
) {
  let accessToken = localStorage.getItem("accessToken");

  const headers: HeadersInit = {
    ...(options.headers || {}),
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  let response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    const refreshToken = localStorage.getItem("refreshToken");

    if (!refreshToken) {
      window.location.href = "/login";
      throw new Error("Login required.");
    }

    const refreshResponse = await apiFetch("/api/auth/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refreshToken,
      }),
    });

    if (!refreshResponse.ok) {
      localStorage.clear();
      window.location.href = "/login";
      throw new Error("Session expired.");
    }

    const refreshData = await refreshResponse.json();

    localStorage.setItem(
      "accessToken",
      refreshData.accessToken
    );

    accessToken = refreshData.accessToken;

    response = await fetch(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });
  }

  return response;
}