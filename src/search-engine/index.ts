import controllers from "./controllers"
import services from "./services"
import models from "./models"

services.mainService()
const SearchEngine = {
  controllers,
  services,
  models
}

export default SearchEngine;