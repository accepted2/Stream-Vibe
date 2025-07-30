import MovieBanner from "@/sections/MovieBanner";
import MoviesBanner from "@/sections/MoviesBanner";
import MovieDetails from "@/sections/MovieDetails";


export const metadata = {
  title: 'Movie - Kantara'
}

export default () => {

  return (
    <>
      <MovieBanner />
      <MovieDetails />
    </>
  )
}