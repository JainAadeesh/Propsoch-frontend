export default function Stats() {
    return (
      <div className="bg-orange-600" id="stats">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Trusted by Homebuyers
            </h2>
            <p className="mt-3 text-xl text-orange-200 sm:mt-4">
              We deliver proven results with our data-first approach.
            </p>
          </div>
          <dl className="mt-10 text-center sm:max-w-3xl sm:mx-auto sm:grid sm:grid-cols-3 sm:gap-8">
            <div className="flex flex-col">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-orange-200">
                Projects Analyzed
              </dt>
              <dd className="order-1 text-4xl md:text-5xl font-extrabold text-white">
                500+
              </dd>
            </div>
            <div className="flex flex-col mt-8 sm:mt-0">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-orange-200">
                Hours of Advisory
              </dt>
              <dd className="order-1 text-4xl md:text-5xl font-extrabold text-white">
                2,700+
              </dd>
            </div>
            <div className="flex flex-col mt-8 sm:mt-0">
              <dt className="order-2 mt-2 text-base leading-6 font-medium text-orange-200">
                Trusted Developers
              </dt>
              <dd className="order-1 text-4xl md:text-5xl font-extrabold text-white">
                200+
              </dd>
            </div>
          </dl>
        </div>
      </div>
    );
  }
