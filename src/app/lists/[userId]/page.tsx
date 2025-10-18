const ListsPage = async ({ params }:{
  params: Promise<{ userId: string; }>;
}) => {
  const { userId } = await params;

  return (
    <>
      These are the lists for user {userId}.
    </>
  );
}
 
export default ListsPage;