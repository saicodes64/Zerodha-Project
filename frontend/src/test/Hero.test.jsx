import React from "react";
import {render, screen} from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {describe, it, expect} from "vitest";
import Hero from "../LandingPage/Home/Hero";

// Test suite 
describe('Hero Component', () => {
    it("renders hero image", () => {
        render(<Hero/>);
        const heroImage = screen.getByAltText('Hero Image');
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src", "media/homeHero.png");
    });
})