// Everything the site shows. The homes are samples until the client sends the real ones.
const SITE = {
  phone: "0727 913 094", whatsapp: "254727913094",
  minNights: 2, // the shortest stay
  sheet: "https://docs.google.com/spreadsheets/d/1iM9rBuElzrQxNvL8lAWFnpRDjxoHWl-sBM-064mHPxY/edit" // link to the Google Sheet with the taken nights
};
const HOMES = [
  ["mbuyu-house", "Mbuyu House", "Mwakingali", "Whole house", 6, 3, 2, 9500, "Wi-Fi, Kitchen, Parking, Garden", "A three bedroom house with a shaded veranda for the evenings."],
  ["tembo-one-bedroom", "Tembo One Bedroom", "Sofia", "Apartment", 2, 1, 1, 4500, "Wi-Fi, Kitchen, Desk, Parking", "A one bedroom apartment with a bright living room."],
  ["acacia-cabin", "Acacia Cabin", "Birikani", "Cabin", 3, 2, 1, 5500, "Kitchen, Parking, Garden", "A wooden cabin with two beds and an outdoor seat."],
  ["simba-house", "Simba House", "Birikani", "Whole house", 8, 4, 3, 12000, "Wi-Fi, Kitchen, Parking, Garden", "A four bedroom house with a big living room for groups."],
  ["pundamilia-studio", "Pundamilia Studio", "Kaloleni", "Studio", 2, 1, 1, 3000, "Wi-Fi, Kitchenette, Parking", "A simple studio with a table to eat or work at."],
  ["kilima-cottage", "Kilima Cottage", "Mwakingali", "Cottage", 4, 2, 1, 6500, "Wi-Fi, Kitchen, Parking", "A two bedroom cottage with big windows."],
  ["kasigau-one-bedroom", "Kasigau One Bedroom", "Kaloleni", "Apartment", 2, 1, 1, 4000, "Wi-Fi, Kitchen, Parking", "A one bedroom apartment for a stop on a long journey."],
  ["twiga-two-bedroom", "Twiga Two Bedroom", "Sofia", "Apartment", 4, 2, 2, 7000, "Wi-Fi, Kitchen, Parking", "Two bedrooms, each with its own bathroom."],
  ["familia-house", "Familia House", "Ikanga", "Whole house", 6, 3, 2, 8000, "Wi-Fi, Kitchen, Parking, Garden", "A family house with a fenced garden."],
  ["maua-studio", "Maua Studio", "Mwakingali", "Studio", 2, 1, 1, 3500, "Wi-Fi, Kitchenette, Fan", "A small studio for two with its own entrance."],
  ["swala-studio", "Swala Studio", "Ikanga", "Studio", 2, 1, 1, 2800, "Wi-Fi, Kitchenette", "A studio for one or two people."]
].map(([id, name, area, type, guests, beds, baths, price, has, about]) => ({ id, name, area, type, guests, beds, baths, price, has: has.split(", "), about }));
// Nights that are not free: home, first night, day it is free again.
// Filled from the Google Sheet by sheet.js.
const BOOKED = [];
