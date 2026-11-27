import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { ApolloProvider } from '@apollo/client/react'
import { ViajeProvider } from '../context/ViajeProvider'
import { clienteApollo } from '../graphql/cliente'

// Renderiza un componente con los mismos proveedores que App (Apollo, plan de viaje y router).
// "ruta" simula la URL inicial, igual que MemoryRouter con initialEntries en la guía.
export function renderizar(ui, { ruta = '/' } = {}) {
    return render(
        <ApolloProvider client={clienteApollo}>
            <ViajeProvider>
                <MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>
            </ViajeProvider>
        </ApolloProvider>,
    )
}
