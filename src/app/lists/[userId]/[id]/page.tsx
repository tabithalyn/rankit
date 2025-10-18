const ListPage = async ({ params }:{
  params: Promise<{ id: string; }>;
}) => {
  const { id } = await params;

  return (
    <>
      <h1>This is list with ID {id}.</h1>
    </>
  );
}
 
export default ListPage;