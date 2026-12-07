
import { Router } from "express";
const carRouter:Router = Router()

import { CreateCarCategory, getAllCategory, CreateCarMakes, getAllCarMake, CreateCarModel, getAllCarModel, createCar, getAllCars } from "./cars.controller";


carRouter.post('/create/category',CreateCarCategory)
carRouter.get('/categories', getAllCategory)
carRouter.post('/create/make', CreateCarMakes)
carRouter.get('/make', getAllCarMake)
carRouter.get('/model', getAllCarModel)
carRouter.post('/create/model', CreateCarModel)
carRouter.post('/create/car', createCar)
carRouter.get('/cars', getAllCars)


export default carRouter