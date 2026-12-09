export const asyncHandler = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);
export const AppError = (message, status=400) => Object.assign(new Error(message), { status });
export const ok = (res, data, status=200) => res.status(status).json({ success:true, data });
