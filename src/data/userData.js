// Demo user data for the prototype. There is no backend yet, so profile
// details are kept in localStorage and fall back to the defaults below.

const DEFAULTS = {
  name: "Zeyad Waleed",
  bio: "Talented goalkeeper currently playing for Al Ahly, one of Egypt's most prestigious football clubs. Born and raised in Cairo.",
  email: "ZOZ@sportofolio.com",
  pronouns: "he/him",
  url: "http://sportofolio/profile/{id}",
};

const read = (key) => localStorage.getItem(key) || DEFAULTS[key];
const write = (key, value) => localStorage.setItem(key, value);

export const getName = () => read("name");
export const setName = (value) => write("name", value);

export const getBio = () => read("bio");
export const setBio = (value) => write("bio", value);

export const getEmail = () => read("email");
export const setEmail = (value) => write("email", value);

export const getPronouns = () => read("pronouns");
export const setPronouns = (value) => write("pronouns", value);

export const getUrl = () => read("url");
export const setUrl = (value) => write("url", value);

// Demo accounts that can log in. The domain decides the profile type:
// @coach.com opens the coach profile, @player.com opens the player profile.
export const emails = [
  "karim@coach.com",
  "karim@player.com",
  "zeyad@coach.com",
  "zeyad@player.com",
];

export const addEmail = (newEmail) => {
  if (!emails.includes(newEmail)) {
    emails.push(newEmail);
  }
};
