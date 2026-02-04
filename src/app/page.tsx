import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-primary mb-4">Adore Him</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Serving the Archdiocese of Denver by connecting adorers.
          Post your holy hour when you cannot attend, or take an hour to spend time with our Lord.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="card text-center">
          <h2 className="text-2xl font-semibold text-primary mb-4">Need Coverage?</h2>
          <p className="text-gray-600 mb-6">
            Cannot make your scheduled adoration hour? Post it here and another faithful Catholic will cover for you.
          </p>
          <Link href="/register" className="btn-primary inline-block">
            Create Account to Post
          </Link>
        </div>

        <div className="card text-center">
          <h2 className="text-2xl font-semibold text-primary mb-4">Want to Adore?</h2>
          <p className="text-gray-600 mb-6">
            Browse available hours and spend extra time with Jesus in the Blessed Sacrament.
          </p>
          <Link href="/hours" className="btn-secondary inline-block">
            View Available Hours
          </Link>
        </div>
      </div>

      <div className="card bg-secondary-light/30">
        <h2 className="text-2xl font-semibold text-primary mb-4 text-center">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              1
            </div>
            <h3 className="font-semibold mb-2">Post Your Hour</h3>
            <p className="text-sm text-gray-600">
              Share your adoration time, location, and chapel code (visible only to the taker).
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              2
            </div>
            <h3 className="font-semibold mb-2">Someone Takes It</h3>
            <p className="text-sm text-gray-600">
              A fellow Catholic accepts your hour and receives the chapel details.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">
              3
            </div>
            <h3 className="font-semibold mb-2">Communicate Anonymously</h3>
            <p className="text-sm text-gray-600">
              Use the message board to coordinate while keeping identities protected.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
