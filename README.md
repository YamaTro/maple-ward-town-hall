# Maple Ward Town Hall — Open Agentic Website

Part of the **Maple Ward Civic Life-Event Navigator**, built for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/). Three independent civic websites — Town Hall, the Public Library, and Local Transit — each publish their own open agent network, and the Town Hall planner coordinates a visit across all three in the visitor's browser.

**Live site:** https://yamatro.github.io/maple-ward-town-hall/

## What this site does

Town Hall is the hub. It covers address registration and the Resident Certificate, plus bulky-waste collection days and sticker fees by district. Its planner agent reads its own residency and waste data, then — with the visitor's consent — calls the partner agents at the Library and Transit sites to build one ordered Morning Action Plan (documents, fees, bus connection, pickup slot).

## The three sites

| Site | Live URL | Repository |
| --- | --- | --- |
| Town Hall (this site) | https://yamatro.github.io/maple-ward-town-hall/ | https://github.com/YamaTro/maple-ward-town-hall |
| Public Library | https://maple-ward-library.netlify.app/ | https://github.com/YamaTro/maple-ward-library |
| Local Transit | https://maple-ward-transit.vercel.app/ | https://github.com/YamaTro/maple-ward-transit |

## Try it with your own key

The town hosts only static files and pays nothing for inference. Open the live site, browse the service information (it works with no key), then in **Visit planner** open **AI settings**, choose **Otari** or **OpenRouter**, paste your own key, and run the preset **A student's first morning**. Your key stays in page memory and is cleared on reload. Use fictional details.

## How it works

This site follows the Worldwide Agentic Web MVP Profile 0.3 (agentic-web commit `c670081c4b15610d68901e3ff648e5ae03ad7e6f`). It publishes `agent-manifest.json`, `maple_town_hall.network.json`, `agent-mcp.json`, `.well-known/` discovery files and a `bridge/` page, and runs the upstream browser runtime in `runtime/` unchanged. Partner calls are cross-origin and consent-gated; shared reads run in hidden frames on the partner's origin, and shared writes open the partner's own confirmation window.

Maple Ward is a fictional town; schedules, fees and rules are demo data. Drafts prepare an in-person visit — they do not book a live slot, issue a document, or collect payment.

## License

Apache-2.0 (see `LICENSE`).
