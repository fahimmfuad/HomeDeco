# Home deco game

A 3D home decorating game. Enter your name, pick a 1, 2 or 3 bedroom apartment, furnish it from the IKEA Malaysia range, choose paint, floors, doors and curtains, and save your homes with their history.

## Play it

Open `index.html` in a browser. There is nothing to install or build.

## Files

- `items.js`: the IKEA Malaysia products, one per line, with prices and sizes
- `catalog.js`: paint colors, floors, doors and apartment layouts
- `models.js`: the 3D shapes for each piece of furniture
- `app.js`: the game itself
- `style.css` and `index.html`: the page
- `together.js`: shared rooms for "Play together"
- `firebase-config.js`: which Firebase project the rooms use. These values are public by design
- `database.rules.json`: who may read and change what in the rooms. Paste it into the Rules tab of the Realtime Database
- `firebase/`: Firebase JavaScript SDK 12.19.0, Apache 2.0 license, only loaded when a room is opened
- `three.min.js` and `OrbitControls.js`: three.js r147, MIT license, see `THREE-LICENSE.txt`

The `?v=` codes in `index.html` make browsers fetch changed files. If you edit a `.js` or `.css` file by hand, change every `?v=` code to anything new before you publish.

## Play together

Open a home, press **Play together** and send friends the link or the 6-character code. Everyone in the room can change the home, and anyone with the code can join. The room keeps every change after everyone has left, so friends can go on decorating while the owner is away. Shared homes stay in **My homes**, where **Open together** goes back to the room. It needs a free Firebase project with a Realtime Database, the rules in `database.rules.json`, and Anonymous sign-in turned on. Until `firebase-config.js` is filled in, the button stays hidden. It works on the website, not when `index.html` is opened as a file.

Saved homes stay in the browser they were saved in.

## Note

Fan-made and not affiliated with IKEA. Product names belong to IKEA. Prices are from ikea.com/my, late September to December 2026, and may have changed. Sizes marked `~` in `items.js` are estimates.
