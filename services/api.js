import axios from "axios";
import Constants from "expo-constants";

let baseURL;

// Expo web → usa localhost
if (Constants.platform?.web) {
  baseURL = "http://localhost:3000";
}
// Expo Go no celular físico → usa IP da rede
else {
  baseURL = "http://192.168.0.14:3000"; // troque pelo IP do seu PC
}

export default axios.create({
  baseURL,
  timeout: 5000
});
