import axios, { CanceledError} from "axios"

axios.create({
  baseURL: "https://deckofcardsapi.com/api/deck",
  timeout: 1000,
  headers: { "X-Custom-Header": "foobar" },
})

export default axios

export { CanceledError }