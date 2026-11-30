// Direcciones antiguas que ya no existen: a la portada (igual que hacía la web anterior).
export function GET(req: Request) {
  return Response.redirect(new URL("/", req.url), 308);
}
