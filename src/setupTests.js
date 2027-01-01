// Adds matchers such as toBeInTheDocument() and toBeDisabled() to expect().
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
    cleanup()
    localStorage.clear()
})

// import { vi } from "vitest";

// vi.stubGlobal(
//     "fetch",
//     vi.fn(() =>
//         Promise.resolve({
//             ok: true,
//             json: () =>
//                 Promise.resolve({
//                     allergens: [
//                         "Milk",
//                         "Eggs",
//                         "Peanuts",
//                         "Tree Nuts",
//                         "Soy",
//                         "Wheat",
//                         "Fish",
//                         "Shellfish",
//                         "Sesame",
//                         "Mustard",
//                         "Celery",
//                         "Lupin",
//                         "Sulphites",
//                     ],
//                 }),
//         })
//     )
// );