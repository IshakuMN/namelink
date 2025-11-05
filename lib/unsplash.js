// Using Unsplash Source for free placeholder images
// Alternative: Use Pexels or Pixabay API if you want more control

export function getImageUrl(searchTerm, width = 400, height = 300, index = 0) {
  // Using Picsum Photos as a free alternative that doesn't require API key
  // In production, you might want to use Unsplash API, Pexels, or Pixabay
  const seed = searchTerm.toLowerCase().replace(/\s+/g, "-") + index;
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

export function getWordImages(word, imageSearchTerms) {
  // Handle undefined or null imageSearchTerms
  if (!imageSearchTerms || !Array.isArray(imageSearchTerms)) {
    return [
      { url: getImageUrl(word, 400, 300, 0), alt: word },
      { url: getImageUrl(word, 400, 300, 1), alt: word },
      { url: getImageUrl(word, 400, 300, 2), alt: word },
    ];
  }

  return imageSearchTerms.map((term, index) => ({
    url: getImageUrl(term, 400, 300, index),
    alt: term,
  }));
}
