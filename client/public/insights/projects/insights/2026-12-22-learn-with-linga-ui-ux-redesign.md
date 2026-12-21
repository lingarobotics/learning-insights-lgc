# Project Insight — Learn With Linga UI/UX Redesign

---

## 1. Context

I built my own learning platform:

**Learn With Linga**

The platform organizes reasoning-based learning into multiple dimensions. As the content and navigation evolved, I wanted the interface to communicate the structure more clearly and make exploration easier.

The goal was not simply to change the visual appearance.

I wanted to improve:

- How users understand the platform.
- How they discover available dimensions.
- How they move between sections.
- How the interface behaves across desktop and mobile.

> A redesign should improve the user's journey, not merely change the appearance of a page.

---

## 2. The Previous Interface

The earlier version provided the basic navigation needed to access the platform's content.

### Previous Home Page

![Previous Home Page](/images/development-and-debugging-screenshots/previous-home-page-before-v2.0.0.png)

### Previous Dimensions Page

![Previous Dimensions Page](/images/development-and-debugging-screenshots/previous-dimensions-page-before-v2.0.0.png)

The pages were functional, but I wanted a clearer visual hierarchy and a more intentional exploration experience.

I started asking:

- Does the Home page communicate what users can do?
- Can users identify and switch between dimensions easily?
- Are the page responsibilities clear?
- Does the layout remain usable on smaller screens?

---

## 3. Redesign Decisions

I approached the redesign by considering the responsibility of each page.

### Home Page

The Home page acts as the main entry point.

It needed to introduce the platform, present the available dimensions, and provide a direct route into the content.

### Dimensions Page

The Dimensions page provides a focused way to explore and switch between the available learning dimensions.

### Consistency

Both pages needed to share a coherent visual language through typography, spacing, content hierarchy, and interaction patterns.

> A page should have a purpose beyond simply existing as a route.

---

## 4. Building and Visual Inspection

I used the builder UI to work on the interface while inspecting the rendered result through its side preview.

![Builder UI showing the agent building with a side preview](/images/development-and-debugging-screenshots/taken-screenshot-while-agent-in-builder-ui-does-the-building-while-inspecting-visually-with-shown-side-preview.png)

I treated the preview as an inspection surface.

The implementation still needed to be checked against the intended result. A generated interface should not be assumed correct simply because the building process completed.

My process was:

1. Define the intended interface.
2. Build the implementation.
3. Inspect the rendered result.
4. Identify mismatches.
5. Refine and inspect again.

---

## 5. Mobile Responsiveness

A desktop layout does not automatically become usable on mobile.

I used the builder's viewport inspection capability to check how the interface adapted to a smaller screen.

![Mobile responsiveness inspection in builder UI](/images/development-and-debugging-screenshots/in-builder-ui-checking-the-mobile-responsiveness-with-help-of-built-in-feature-to-visually-check-how-it-fit-with-mobile.png)

I focused on whether:

- Content remained readable.
- Layout sections adapted to the available width.
- Interactive elements remained accessible.
- The visual hierarchy was preserved.

> Responsive design is not simply shrinking a desktop layout. It is preserving usability when the available space changes.

---

## 6. Redesigned Home Page

![Redesigned Home Page](/images/development-and-debugging-screenshots/home-page.png)

The redesigned Home page became the central entry point for exploring the platform.

### Discovering Dimensions from Home

![Home page listing available dimensions and navigation](/images/development-and-debugging-screenshots/home-page-listing-out-all-dimensions-available-route-to-that-dimension-user-clicks.png)

Users can identify a dimension and navigate directly to it.

The Home page therefore supports both platform introduction and content discovery.

---

## 7. Redesigned Dimensions Page

![Redesigned Dimensions Page](/images/development-and-debugging-screenshots/dimensions-page-in-which-user-switch-between-dimensions-to-read-their-intended-perspective.png)

The Dimensions page provides a dedicated place to explore the available perspectives.

Users do not need to return to the Home page every time they want to switch dimensions.

This gives the page a distinct responsibility within the navigation structure.

---

## 8. What I Learned

The redesign made me think about the relationship between visual design and application structure.

I learned to evaluate:

- The responsibility of each page.
- The path between user intention and action.
- Visual consistency across routes.
- Responsive behaviour during development.
- The difference between generated output and verified rendering.

> Good UI/UX is not about adding more visual elements. It is about reducing unnecessary effort between user intention and the intended action.

---

## Final Thought

I initially looked at the redesign as a visual task.

But the more I examined the interface, the more I understood that it was also a navigation and usability problem.

The objective was not to make individual screens look different.

It was to make the platform easier to understand and explore.

> Building a better interface starts with understanding what each interaction is supposed to achieve.

---

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)  
GitHub: [github.linga.engineer](https://github.linga.engineer)  
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)  
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)  
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)  
Email: [contact@linga.engineer](mailto:contact@linga.engineer)
