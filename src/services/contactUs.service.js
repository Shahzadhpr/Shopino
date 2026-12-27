import http from "./http";

// Submit the contact form to the API.
export const sendContactUsMessage = async (form) => {
  const { data } = await http.post("/v1/contact-us/", form);
  return data;
};
