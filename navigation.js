export const destinations=["Moon","Mars","Europa","Titan","Kepler-186f"];
export function travelEstimate(name){return ({Moon:"3 days · training route",Mars:"7 months · transfer window",Europa:"6 years · outer system",Titan:"7 years · outer system","Kepler-186f":"Long-range experimental route"})[name]||"Route unavailable";}
