export const fetcher = (url: string) => 
  fetch(url, { next: { revalidate: 0 } }).then(res => res.json());
