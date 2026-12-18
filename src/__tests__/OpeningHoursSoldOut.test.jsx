import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'

import MenuItemCard from '../components/MenuItemCard.jsx'
import VendorCard from '../components/VendorCard.jsx'


// Sample menu item

const menuItem = {
    id: '2417109-m1',
    vendorId: '2417109-test-shop',
    name: 'Chicken Rice',
    description: 'Delicious chicken rice',
    category: 'Rice',
    price: 6.50,
    available: true,
    soldOut: false,
    allergens: [],
    halalStatus: 'unknown'
}


// Sample vendor

const vendor = {
    id: '2417109-test-shop',
    name: 'Campus Delight Cafe',
    location: 'Mahallah Cafe',
    openHours: '07:00 - 22:00',
    isOpen: true,
    approved: true
}


// Sold Out feature tests

describe('Sold Out Feature - 2417109', () => {

    it('allows available food to be added to cart', async () => {

        const onAdd = vi.fn()

        render(
            <MenuItemCard
                item={menuItem}
                onAdd={onAdd}
            />
        )

        const button = screen.getByRole('button', {
            name: 'Add to cart'
        })

        expect(button).toBeEnabled()

        await userEvent.click(button)

        expect(onAdd).toHaveBeenCalledWith(menuItem)
    })


    it('displays a Sold Out badge', () => {

        render(
            <MenuItemCard
                item={{
                    ...menuItem,
                    soldOut: true
                }}
                onAdd={vi.fn()}
            />
        )

        expect(
            screen.getByText('SOLD OUT', { exact: true })
        ).toBeInTheDocument()
    })


    it('disables Add to cart when soldOut is true', () => {

        render(
            <MenuItemCard
                item={{
                    ...menuItem,
                    soldOut: true
                }}
                onAdd={vi.fn()}
            />
        )

        expect(
            screen.getByRole('button', {
                name: 'Sold out'
            })
        ).toBeDisabled()
    })


    it('prevents sold-out food from being added to cart', async () => {

        const onAdd = vi.fn()

        render(
            <MenuItemCard
                item={{
                    ...menuItem,
                    available: false,
                    soldOut: true
                }}
                onAdd={onAdd}
            />
        )

        await userEvent.click(
            screen.getByRole('button', {
                name: 'Sold out'
            })
        )

        expect(onAdd).not.toHaveBeenCalled()
    })


    it('supports existing unavailable menu items', () => {

        render(
            <MenuItemCard
                item={{
                    ...menuItem,
                    available: false,
                    soldOut: false
                }}
                onAdd={vi.fn()}
            />
        )

        expect(
            screen.getByRole('button', {
                name: 'Sold out'
            })
        ).toBeDisabled()
    })


    it('enables ordering when food becomes available again', () => {

        const { rerender } = render(
            <MenuItemCard
                item={{
                    ...menuItem,
                    available: false,
                    soldOut: true
                }}
                onAdd={vi.fn()}
            />
        )

        expect(
            screen.getByRole('button', {
                name: 'Sold out'
            })
        ).toBeDisabled()

        rerender(
            <MenuItemCard
                item={{
                    ...menuItem,
                    available: true,
                    soldOut: false
                }}
                onAdd={vi.fn()}
            />
        )

        expect(
            screen.getByRole('button', {
                name: 'Add to cart'
            })
        ).toBeEnabled()
    })

})


// Opening Hours feature tests

describe('Opening Hours Feature - 2417109', () => {

    it('displays the vendor opening hours', () => {

        render(
            <MemoryRouter>
                <VendorCard vendor={vendor} />
            </MemoryRouter>
        )

        expect(
            screen.getByText(/07:00 - 22:00/)
        ).toBeInTheDocument()
    })


    it('displays Open now when the shop is open', () => {

        render(
            <MemoryRouter>
                <VendorCard vendor={vendor} />
            </MemoryRouter>
        )

        expect(
            screen.getByText('Open now')
        ).toBeInTheDocument()
    })


    it('displays Closed when the shop is closed', () => {

        render(
            <MemoryRouter>
                <VendorCard
                    vendor={{
                        ...vendor,
                        isOpen: false
                    }}
                />
            </MemoryRouter>
        )

        expect(
            screen.getByText('Closed')
        ).toBeInTheDocument()
    })


    it('displays updated opening hours', () => {

        const { rerender } = render(
            <MemoryRouter>
                <VendorCard vendor={vendor} />
            </MemoryRouter>
        )

        expect(
            screen.getByText(/07:00 - 22:00/)
        ).toBeInTheDocument()

        rerender(
            <MemoryRouter>
                <VendorCard
                    vendor={{
                        ...vendor,
                        openHours: '08:00 - 21:00'
                    }}
                />
            </MemoryRouter>
        )

        expect(
            screen.getByText(/08:00 - 21:00/)
        ).toBeInTheDocument()
    })


    it('handles missing opening hours', () => {

        render(
            <MemoryRouter>
                <VendorCard
                    vendor={{
                        ...vendor,
                        openHours: undefined
                    }}
                />
            </MemoryRouter>
        )

        expect(
            screen.getByText(/Not specified/)
        ).toBeInTheDocument()
    })

})