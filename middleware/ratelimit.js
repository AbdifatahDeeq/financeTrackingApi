import rateLimit from "express-rate-limit";

export const ratelimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too mutch request, please try it again"

})