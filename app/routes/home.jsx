import { useState } from "react";
import { Form, isRouteErrorResponse, Link, useRouteError } from "react-router";
import { Welcome } from "../welcome/welcome";

export function meta() {
  return [
    { title: "Weather" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader({ request }) {
  // Fetch data from the api
  // The loader only runs on the server

  // Retrieve the city name from the URL search parameters

  let url = new URL(request.url);

  let searchParams = url.searchParams;
  let city = searchParams.get("city") || "Nairobi";

  let res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`,
  );
  let weatherData = await res.json();

  // Return the fetched data to the component to be displayed
  return weatherData;
}

export default function Home({ loaderData }) {
  return (
    <main
      className={`h-screen ${loaderData.weather[0].description.includes("rain") ? "bg-[url('https://www.sabisabi.com/application/files/7217/0654/0544/smelling-the-rains-down-in-africa-sabi-sabi-banner.JPG?fID=33950&ftid=9&d=0')]" : loaderData.weather[0].description.includes("clear sky") ? "bg-[url('https://plus.unsplash.com/premium_photo-1733306531071-087c077e1502?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3VubnklMjBkYXl8ZW58MHx8MHx8fDA%3D')]" : "bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbzoqw5qeTLrLdDBgAOV3rWS9o4zWEcv7fHg&s')]"}   bg-cover bg-center bg-black/40 bg-blend-overlay`}
    >
      <div className="max-w-4xl mx-auto pt-8">
        <h1 className="text-6xl font-bold text-center">Weather</h1>

        <div className="grid grid-cols-3 items-end mt-20">
          <div className="col-span-2 flex gap-4 items-center pb-20">
            <p className="text-5xl">{loaderData.main.temp}&deg;C</p>
            <h2 className="text-4xl font-semibold">{loaderData.name}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${loaderData.weather[0].icon}@2x.png`}
              alt=""
            />
          </div>
          <div className="col-span-1 bg-black/60 p-4 rounded-lg">
            <Form className="flex gap-2 items-center ">
              <input
                type="text"
                name="city"
                aria-label="enter city name"
                placeholder="Search city"
                defaultValue={loaderData.name || ""}
                className="border border-gray-500 px-4 py-2 rounded w-full"
              />
              <button className="bg-orange-500 p-2 rounded">Search</button>
            </Form>
            <ul className="mt-8 space-y-4">
              <li>
                <Link to="/?city=mombasa" className="hover:underline">
                  Mombasa
                </Link>
              </li>
              <li>
                <Link to="/?city=kisumu" className="hover:underline">
                  Kisumu
                </Link>
              </li>
              <li>
                <Link to="/?city=entebbe" className="hover:underline">
                  Entebbe
                </Link>
              </li>
            </ul>

            <div className="mt-8">
              <h3 className="font-semibold">Weather details</h3>
              <div className="mt-4 space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">Cloudy</span>
                  <span>{loaderData.clouds.all}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Wind</span>
                  <span>{loaderData.wind.speed}km/h</span>
                </div>{" "}
                <div className="flex justify-between">
                  <span className="text-gray-400">Humidity</span>
                  <span>{loaderData.main.humidity}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <p>Temp: {loaderData.main.temp}</p> */}
    </main>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>
          {error.status} {error.statusText}
        </h1>
        <p>{error.data}</p>
      </div>
    );
  } else if (error instanceof Error) {
    console.error(error);
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-red-500 font-bold text-7xl">Error</h1>
          <img src="/error.svg" alt="" className="w-60" />
          <p className="text-red-500">{error.message}</p>

          <Link
            to="/"
            className="bg-white hover:bg-gray-300 text-black px-4 py-2 rounded-lg active:scale-[.97] transition ease-in-out"
          >
            Go to home
          </Link>
        </div>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
}
