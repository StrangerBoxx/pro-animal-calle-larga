// Logo de la agrupación (public/images/logo.png)
const Logo = () => (
  <img
    src={`${import.meta.env.BASE_URL}images/logo.png`}
    alt="Agrupación Pro Animal Calle Larga"
    width="511"
    height="192"
    className="h-12 sm:h-14 lg:h-16 w-auto rounded-lg shadow-sm"
  />
);

export default Logo;
