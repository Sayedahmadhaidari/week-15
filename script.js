
async function compareCountries(nameA, nameB) {
  try {
    // API base URL
    const baseURL = "https://countries.dev/name/";

    // Fetch both countries simultaneously
    const [responseA, responseB] = await Promise.all([
      fetch(`${baseURL}${encodeURIComponent(nameA)}`),
      fetch(`${baseURL}${encodeURIComponent(nameB)}`)
    ]);

    // Check HTTP responses
    if (!responseA.ok) {
      throw new Error(
        `Could not find ${nameA}. Status: ${responseA.status}`
      );
    }

    if (!responseB.ok) {
      throw new Error(
        `Could not find ${nameB}. Status: ${responseB.status}`
      );
    }

    // Convert responses to JSON
    const dataA = await responseA.json();
    const dataB = await responseB.json();

    // Get country information
    const countryA = Array.isArray(dataA) ? dataA[0] : dataA;
    const countryB = Array.isArray(dataB) ? dataB[0] : dataB;

    // Check country data
    if (!countryA || !countryB) {
      throw new Error("Country data was not found.");
    }

    // Get population values
    const populationA = countryA.population;
    const populationB = countryB.population;

    // Validate population values
    if (
      typeof populationA !== "number" ||
      !Number.isFinite(populationA) ||
      typeof populationB !== "number" ||
      !Number.isFinite(populationB)
    ) {
      throw new Error("Population data is unavailable or invalid.");
    }

    // Format numbers
    const formatNumber = new Intl.NumberFormat("en-US");

    // Display country populations
    console.log("----- COUNTRY POPULATIONS -----");

    console.log(
      `${countryA.name}: ${formatNumber.format(populationA)} people`
    );

    console.log(
      `${countryB.name}: ${formatNumber.format(populationB)} people`
    );

    // Compare populations
    console.log("----- POPULATION COMPARISON -----");

    if (populationA > populationB) {
      const difference = populationA - populationB;

      console.log(
        `${countryA.name} has ${formatNumber.format(difference)} more people than ${countryB.name}.`
      );

    } else if (populationB > populationA) {
      const difference = populationB - populationA;

      console.log(
        `${countryB.name} has ${formatNumber.format(difference)} more people than ${countryA.name}.`
      );

    } else {
      console.log("Both countries have the same population.");
    }

  } catch (error) {
    console.error("Error comparing countries:", error.message);
  }
}

// Test the function
compareCountries("Afghanistan", "Pakistan");
