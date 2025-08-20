let superHeros = [];

const getSuperHeros = async () => {
  try {
    const response = await fetch("https://akabab.github.io/superhero-api/api/all.json");
    const data = await response.json();
    superHeros = data;
  } catch (error) {
    console.error("Error fetching superhero data:", error);
  }
};

const getAlterEgosFromHeros = () => {
  let alterEgosFromHeros = [];
  superHeros.map((hero) => {
    const alterEgo = hero.biography.alterEgos;
    if (alterEgo === "No alter egos found.") {
      return;
    }
    alterEgosFromHeros.push(alterEgo);
  });

  console.log(`\nAlter egos:\n${alterEgosFromHeros}\n`);
};

const getCountFromFirstAppearanceWherePublisherMarvelComics = () => {
  const count = superHeros.reduce((acumulator, hero) => {
    const publisher = hero.biography.publisher;

    const firstAppearance = hero.biography.firstAppearance;

    if (publisher === "Marvel Comics" && firstAppearance) {
      acumulator += firstAppearance.length;
    }

    return acumulator;
  }, 0);

  console.log(`\nNumber of characters in first appearance of Marvel Comics heroes:\n${count}\n`);
};

const getAllHeroesFromDC = () => {
  const dcHeroes = superHeros.filter((hero) => hero.biography.publisher === "DC Comics").map((hero) => hero.name);
  console.log(`\nDC Comics heroes:\n${dcHeroes}\n`);
  return dcHeroes;
};

const sortHeroesByNameLength = () => {
  const sortedHeroes = [...superHeros].sort((a, b) => {
    return a.name.length - b.name.length;
  });
  console.log(`\nSuperHeroes sorted by name length:\n`, sortedHeroes);
  return sortedHeroes;
};

const main = async () => {
  await getSuperHeros();

  getAlterEgosFromHeros();

  getCountFromFirstAppearanceWherePublisherMarvelComics();

  getAllHeroesFromDC();

  sortHeroesByNameLength();
};

main();
