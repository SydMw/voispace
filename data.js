// VoiSpace design. Everything here is a sample until the client sends real homes.
const SITE = {
  phone: "0727 913 094", whatsapp: "254727913094",
  minNights: 2,      // the shortest stay
  commission: 0.12,  // an example until the client decides
  holdMinutes: 15    // how long nights are kept while a guest pays
};
const HOMES = [
  ["mbuyu-house", "Mbuyu House", "Amina", "Mwakingali", "Whole house", 6, 3, 2, 9500, "Wi-Fi, Kitchen, Parking, Garden", "A three bedroom house with a shaded veranda for the evenings."],
  ["tembo-one-bedroom", "Tembo One Bedroom", "Kamau", "Sofia", "Apartment", 2, 1, 1, 4500, "Wi-Fi, Kitchen, Desk, Parking", "A one bedroom apartment with a bright living room."],
  ["acacia-cabin", "Acacia Cabin", "Wanjiru", "Birikani", "Cabin", 3, 2, 1, 5500, "Kitchen, Parking, Garden", "A wooden cabin with two beds and an outdoor seat."],
  ["simba-house", "Simba House", "Wanjiru", "Birikani", "Whole house", 8, 4, 3, 12000, "Wi-Fi, Kitchen, Parking, Garden", "A four bedroom house with a big living room for groups."],
  ["pundamilia-studio", "Pundamilia Studio", "Kamau", "Kaloleni", "Studio", 2, 1, 1, 3000, "Wi-Fi, Kitchenette, Parking", "A simple studio with a table to eat or work at."],
  ["kilima-cottage", "Kilima Cottage", "Njeri", "Mwakingali", "Cottage", 4, 2, 1, 6500, "Wi-Fi, Kitchen, Parking", "A two bedroom cottage with big windows."],
  ["kasigau-one-bedroom", "Kasigau One Bedroom", "Mwakio", "Kaloleni", "Apartment", 2, 1, 1, 4000, "Wi-Fi, Kitchen, Parking", "A one bedroom apartment for a stop on a long journey."],
  ["twiga-two-bedroom", "Twiga Two Bedroom", "Kamau", "Sofia", "Apartment", 4, 2, 2, 7000, "Wi-Fi, Kitchen, Parking", "Two bedrooms, each with its own bathroom."],
  ["familia-house", "Familia House", "Chebet", "Ikanga", "Whole house", 6, 3, 2, 8000, "Wi-Fi, Kitchen, Parking, Garden", "A family house with a fenced garden."],
  ["maua-studio", "Maua Studio", "Amina", "Mwakingali", "Studio", 2, 1, 1, 3500, "Wi-Fi, Kitchenette, Fan", "A small studio for two with its own entrance."],
  ["swala-studio", "Swala Studio", "Chebet", "Ikanga", "Studio", 2, 1, 1, 2800, "Wi-Fi, Kitchenette", "A studio for one or two people."]
].map(([id, name, host, area, type, guests, beds, baths, price, has, about]) => ({ id, name, host, area, type, guests, beds, baths, price, has: has.split(", "), about }));
// Sample bookings, counted in days from today so the design never looks out of date.
// home, days from today, nights, guest, guests, arriving, host already paid
const SAMPLE = [
  ["mbuyu-house", -3, 5, "Grace Achieng", 4, "Around 4 pm", true],
  ["tembo-one-bedroom", 0, 3, "Peter Mwangi", 2, "Around 2 pm", false],
  ["kasigau-one-bedroom", -1, 2, "Halima Said", 1, "Around 6 pm", false],
  ["simba-house", 1, 3, "Joseph Kilonzo", 7, "Around 3 pm", false],
  ["tembo-one-bedroom", 4, 2, "Ruth Wambui", 2, "After 8 pm", false],
  ["kilima-cottage", 6, 4, "Daniel Otieno", 3, "Around 2 pm", false],
  ["twiga-two-bedroom", 9, 2, "Mercy Chao", 4, "Around 5 pm", false]
];
