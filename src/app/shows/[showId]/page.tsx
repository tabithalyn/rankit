const TvShowPage = async ({ params }:{
  params: Promise<{ showId: string; }>;
}) => {
  const { showId } = await params;

  return (
    <>
      <h1>Show ID: {showId}</h1>
    </>
  );
}
 
export default TvShowPage;