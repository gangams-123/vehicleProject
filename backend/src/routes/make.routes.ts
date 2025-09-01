import { Router } from "express";
import { createMake,getMake,deleteMake,updateMake} from "../controllers/make.controller.js"
const makeRouter = Router();

makeRouter.post("/", createMake);
makeRouter.get("/", getMake);
makeRouter.delete("/:makeId", deleteMake);
makeRouter.put("/",updateMake);

export default makeRouter;
