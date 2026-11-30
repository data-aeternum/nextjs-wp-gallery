// lib/data.js
// Retrieves JSON from three custom WordPress REST API endpoints using the Node
// GOT module. Each endpoint is registered in my Twenty Twenty-Five child theme's
// functions.php and runs its own custom SQL query ($wpdb) that JOINs wp_posts
// with wp_postmeta, using a WHERE clause to return one custom post type:
//   artworks -> artwork posts (artist, year_created, medium, museum, description)
//   artists  -> artist posts  (nationality, birth_year, death_year, movement)
//   museums  -> museum posts  (city, country, year_established, collection_focus)

import got from 'got';

const baseURL =
  'https://dev-full-stack-project-awesome.pantheonsite.io/wp-json/twentytwentyfive-child/v1/';

// The one-line summary shown under each title in a list.
const subtitles = {
  artworks: (item) => `${item.artist}, ${item.year_created}`,
  artists: (item) => `${item.nationality}, ${item.birth_year}–${item.death_year}`,
  museums: (item) => `${item.city}, ${item.country}`,
};

// Fetch the JSON array for one post type ("artworks", "artists" or "museums").
// The endpoint answers 404 when a type has no posts, so treat that as an empty list.
async function fetchType(type) {
  try {
    const response = await got(baseURL + type);
    return JSON.parse(response.body);
  } catch (error) {
    if (error.response && error.response.statusCode === 404) {
      return [];
    }
    throw error;
  }
}

// Used by getStaticPaths in each pages/<type>/[id].js
export async function getAllIds(type) {
  const jsonObj = await fetchType(type);
  return jsonObj.map((item) => {
    return {
      params: {
        id: item.ID.toString(),
      },
    };
  });
}

// Used by getStaticProps in pages/index.js and each pages/<type>/index.js
export async function getSortedList(type) {
  const jsonObj = await fetchType(type);

  jsonObj.sort(function (a, b) {
    return a.post_title.localeCompare(b.post_title);
  });

  return jsonObj.map((item) => {
    return {
      id: item.ID.toString(),
      title: item.post_title,
      subtitle: subtitles[type](item),
      // Only artworks have a featured image; other types send null.
      image: item.image_url || null,
    };
  });
}

// Used by getStaticProps in each pages/<type>/[id].js
// Returns null when the ID is not found, so the page can show a 404.
export async function getData(type, idRequested) {
  const jsonObj = await fetchType(type);

  const objMatch = jsonObj.filter((obj) => {
    return obj.ID.toString() === idRequested;
  });

  if (objMatch.length > 0) {
    return objMatch[0];
  }
  return null;
}

// Used to link related posts across types (for example, an artwork to its artist).
// Returns the first post of a type whose title passes the test, as { id, title }.
export async function findByTitle(type, test) {
  const list = await getSortedList(type);
  const match = list.find((item) => test(item.title));
  return match ? { id: match.id, title: match.title } : null;
}

// Used on artist and museum pages to list the artworks that belong to them.
export async function getArtworksWhere(test) {
  const jsonObj = await fetchType('artworks');
  return jsonObj
    .filter(test)
    .sort((a, b) => Number(a.year_created) - Number(b.year_created))
    .map((item) => {
      return {
        id: item.ID.toString(),
        title: item.post_title,
        subtitle: `${item.artist}, ${item.year_created}`,
        image: item.image_url || null,
      };
    });
}
