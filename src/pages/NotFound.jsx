function NotFound() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold text-green-600">Page Not Found</h1>
        <p className="mt-2">The page you are looking for does not exist.</p>
        <p className="mt-2">You can go back to the <Link to="/" className="text-blue-600 hover:underline">Home Page</Link>.</p>
    </div>
  )
}

export default NotFound