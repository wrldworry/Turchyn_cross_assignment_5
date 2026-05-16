# Turchyn Cross Assignment 5

React Native / Expo application for the API homework. The project continues the event app from the previous assignments and adds real data loading, states, navigation and adaptive screens.

## API used

The app uses the public REST API JSONPlaceholder:

- `GET /posts` — remote event list
- `GET /posts/:id` — event details
- `GET /users` — friends tab data

The request logic is separated into `src/api/eventsApi.js`. API URLs are stored in `src/constants/api.js`.

## Implemented homework requirements

- Fetch API is used for HTTP GET requests.
- Data is saved in React state with `useState`.
- Loading states are shown with `ActivityIndicator`.
- Network errors are handled with an error component and Retry button.
- API data is displayed in `FlatList` using custom cards.
- Navigation is integrated with Stack, Tabs and Drawer.
- `eventId` is passed through `navigation.navigate()` and read from `route.params`.
- Screens are adaptive with `SafeAreaView`, `useWindowDimensions`, flexible width and responsive columns.
- Pages have working logic: search, filtering, refresh, details loading, settings switches, modals and auth validation.

## Project structure

```text
src/
  api/eventsApi.js
  components/
  constants/api.js
  constants/screens.js
  constants/theme.js
  navigation/
  screens/
```

## How to run

```bash
npm install --legacy-peer-deps --no-audit --no-fund
npx expo start -c
```

Then scan the QR code with Expo Go.

## What to demonstrate in screenshots or video

1. Home screen with API event list.
2. Pull-to-refresh or loaded list state.
3. Search and category filtering.
4. Event details screen opened from an event card.
5. Drawer menu.
6. Friends tab with API users.
7. Settings screen with switches and modal.
8. Login / Sign up / Code screens.
9. Landscape orientation or wider layout with adaptive columns.

## Submission

Archive name:

```text
Turchyn_cross_assignment_5.zip
```

LMS comment:

```text
Обираю підхід №2: намагатися отримати вищий бал шляхом можливого доопрацювання роботи відповідно до фідбеку ментора.
```
# Turchyn_cross_assignment_5
