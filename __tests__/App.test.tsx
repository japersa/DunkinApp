import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

jest.mock('../src/app/AppWrapper', () => ({
    AppWrapper: () => <></>,
}));

describe('App', () => {
    it('renders AppWrapper component', () => {
        const { UNSAFE_getByType } = render(<App />);
        // AppWrapper is mocked as an empty component, so just check it renders
        expect(UNSAFE_getByType(require('../src/app/AppWrapper').AppWrapper)).toBeTruthy();
    });
});