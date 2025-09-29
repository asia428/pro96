export default function Contact() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-purple-600 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        You can reach us via email at <b>example@email.com</b>.
      </p>
      <form className="flex flex-col gap-4 w-72">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="border p-2 rounded"
        ></textarea>
        <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
          Send
        </button>
      </form>
    </main>
  );
}
