export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Private Mail Service</h1>
        <p className="text-gray-500 mb-4">A simple email relay API using Gmail SMTP.</p>
        <a
          href="https://github.com/nanda-kshr/private-mail-service"
          className="text-blue-500 hover:underline"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}
