# Traku Button Symbols

This folder is the permanent home for Traku's built-in action-button symbol assets.

## Where to add symbols
Place finished symbol files directly in this folder:

`Traku/assets/buttons/`

## File naming
Use clear, lowercase action names. Examples:

- `save.svg` or `save.png`
- `cancel.svg` or `cancel.png`
- `delete.svg` or `delete.png`
- `add.svg` or `add.png`
- `back.svg` or `back.png`
- `close.svg` or `close.png`
- `confirm.svg` or `confirm.png`

These are examples only; the final names and action mapping will be agreed when the designs are ready.

## Asset guidance
- Preferred format: SVG.
- PNG is also supported; use a transparent background.
- Keep one symbol per file.
- Avoid spaces in filenames; use lowercase kebab-case for multiword names, e.g. `journal-save.svg`.
- Do not rename an asset after it has been connected to an action without updating its code reference.

## Important
Adding an image file here does not automatically connect it to an action. The app code must map each filename to its existing action handler. The symbol can change without changing the underlying action or user data.

When the designs are ready, provide the intended action for each filename. The mapping will then be implemented and tested in Traku.
