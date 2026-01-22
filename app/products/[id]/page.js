export default async function ProductPage({ params }) {
  const { id } = await params;
  return <div>Product ID: {id}</div>
}
