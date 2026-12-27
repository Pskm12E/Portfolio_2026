# Pyie Sone Khaing Min

A portfolio of my engineering work across software, data, AI and embedded systems. It opens with my employment timeline, followed by a searchable project gallery, technical skills, awards and community work.

## Run locally

Use Node.js 22.12 or later and npm. No API keys or backend are required.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To test the production build at [127.0.0.1:5174](http://127.0.0.1:5174/), run the following commands.

```sh
npm run build
npm run preview -- --port 5174
```

## Project structure

The site uses React, TypeScript and Vite. Motion handles transitions and Three.js renders the sculpture. The site respects reduced-motion preferences and provides a static fallback for the 3D scene.

- [App.tsx](src/App.tsx) contains the timeline, education, skills, community roles and contact links.
- [projects.ts](src/data/projects.ts) supplies project dates, technology, awards and links. [Projects.tsx](src/Projects.tsx) handles search, filters and detail dialogs. A URL such as `/#project-fpga` opens a specific project.
- [profile.ts](src/data/profile.ts) contains recognition and interests.
- [public](public/) contains the site icons, images and downloadable resume.

## Artwork

The Yahboom image is based on the [manufacturer’s MicroROS Pi5 photograph](https://github.com/YahboomTechnology/MicroROS-Car-Pi5/blob/main/RaspberryPi5-MicroROS_Car_Yahboom.jpg) with the background and side decals removed. The [PLiZ repository](https://github.com/Pskm12E/Nus_Hackathon) supplies the planning interface screenshot. The PeakForm images are app captures.

The remaining covers use custom artwork. The dashboard and traffic controller demonstrations illustrate project behaviour with example data.
