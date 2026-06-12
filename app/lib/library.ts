export function baseUrl(){
    return ("https://alquran-api.pages.dev/api/quran")
}

export async function banglaNames(){
    const res = await fetch("https://api.npoint.io/34a0a5f0de0df5fd8c6d")
    const data = await res.json();
    return data
}