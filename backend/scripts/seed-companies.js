require('dotenv').config();
const { Company, sequelize } = require('../src/models');

const sectors = [
  ['Technology', 'Software & IT Services'], ['Healthcare', 'Healthcare Technology'],
  ['FinEdge', 'Financial Services'], ['GreenGrid', 'Clean Energy'],
  ['Orbit', 'Logistics'], ['LearnNest', 'Education Technology'],
  ['UrbanRoot', 'Consumer Services'], ['DataCraft', 'Data & Analytics'],
  ['CloudHarbor', 'Cloud Infrastructure'], ['PixelForge', 'Design & Media'],
];
const cities = ['Bengaluru', 'Mumbai', 'Pune', 'Hyderabad', 'Chennai', 'Gurugram', 'Noida', 'Kolkata', 'Ahmedabad', 'Kochi'];

async function seed() {
  const companies = sectors.flatMap(([prefix, industry], sectorIndex) => Array.from({ length: 10 }, (_, index) => {
    const number = sectorIndex * 10 + index + 1;
    const city = cities[(sectorIndex + index) % cities.length];
    const slug = `${prefix.toLowerCase()}-${index + 1}`;
    return {
      company_name: `CareerSetu Demo ${prefix} ${String(index + 1).padStart(2, '0')}`,
      company_email: `hello@${slug}.example`,
      company_website: `https://${slug}.example`,
      industry,
      company_size: ['11_50', '51_200', '201_500'][index % 3],
      founded_year: 2012 + (number % 12),
      headquarters: `${city}, India`,
      about: `CareerSetu demo company ${number} in the ${industry} sector. This development record is safe to replace with verified company data.`,
      is_verified: false,
      is_active: true,
    };
  }));
  await Company.bulkCreate(companies, { ignoreDuplicates: true });
  console.log(`Seeded ${companies.length} demo companies.`);
}

seed().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => sequelize.close());
