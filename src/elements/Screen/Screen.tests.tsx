import { screen } from "@testing-library/react-native"
import { Dimensions, StyleSheet } from "react-native"
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context"
import { Screen } from "."
import { ScreenDimensionsProvider, useScreenDimensions } from "../../utils/hooks"
import { renderWithWrappers } from "../../utils/tests/renderWithWrappers"
import { Text } from "../Text"

const WINDOW_WIDTH = Dimensions.get("window").width
const frame = { x: 0, y: 0, width: WINDOW_WIDTH, height: Dimensions.get("window").height }

const renderWithInsets = (
  component: React.ReactElement,
  insets: { top?: number; left?: number; right?: number } = {}
) =>
  renderWithWrappers(
    <SafeAreaProvider
      initialMetrics={{ frame, insets: { top: 0, bottom: 0, left: 0, right: 0, ...insets } }}
    >
      <ScreenDimensionsProvider>{component}</ScreenDimensionsProvider>
    </SafeAreaProvider>
  )

const Room = () => {
  const { width, safeAreaInsets } = useScreenDimensions()
  const { top, left, right } = useSafeAreaInsets()

  return (
    <>
      <Text>{`width: ${width}`}</Text>
      <Text>{`insets: ${top}, ${left}, ${right}`}</Text>
      <Text>{`screen insets: ${safeAreaInsets.top}, ${safeAreaInsets.left}, ${safeAreaInsets.right}`}</Text>
    </>
  )
}

const styleOf = (testID: string) => StyleSheet.flatten(screen.getByTestId(testID).props.style)

describe("Screen", () => {
  it("keeps the page clear of the left and right safe areas", async () => {
    await renderWithInsets(
      <Screen testID="screen">
        <Room />
      </Screen>,
      { top: 50, left: 30, right: 84 }
    )

    expect(styleOf("screen")).toMatchObject({ marginTop: 50, marginLeft: 30, marginRight: 84 })
    expect(screen.getByText(`width: ${WINDOW_WIDTH - 114}`)).toBeOnTheScreen()
    expect(screen.getByText("insets: 50, 0, 0")).toBeOnTheScreen()
    expect(screen.getByText("screen insets: 50, 0, 0")).toBeOnTheScreen()
  })

  it("keeps the full width when there are no left and right safe areas", async () => {
    await renderWithInsets(
      <Screen testID="screen">
        <Room />
      </Screen>,
      { top: 50 }
    )

    expect(styleOf("screen")).toMatchObject({ marginTop: 50, marginLeft: 0, marginRight: 0 })
    expect(screen.getByText(`width: ${WINDOW_WIDTH}`)).toBeOnTheScreen()
  })

  it("leaves the safe areas to the page when safeArea is false", async () => {
    await renderWithInsets(
      <Screen testID="screen" safeArea={false}>
        <Room />
      </Screen>,
      { top: 50, left: 30, right: 84 }
    )

    expect(styleOf("screen").marginRight).toBeUndefined()
    expect(screen.getByText(`width: ${WINDOW_WIDTH}`)).toBeOnTheScreen()
    expect(screen.getByText("insets: 50, 30, 84")).toBeOnTheScreen()
  })

  it("doesn't add the sides twice when screens are nested", async () => {
    await renderWithInsets(
      <Screen.SafeAreaSides testID="outer">
        <Screen testID="inner">
          <Room />
        </Screen>
      </Screen.SafeAreaSides>,
      { right: 84 }
    )

    expect(styleOf("outer")).toMatchObject({ marginRight: 84 })
    expect(styleOf("inner")).toMatchObject({ marginRight: 0 })
    expect(screen.getByText(`width: ${WINDOW_WIDTH - 84}`)).toBeOnTheScreen()
  })
})

describe("Header", () => {
  it("adds the left and right safe areas to its padding", async () => {
    await renderWithInsets(
      <Screen.ScreenScrollContextProvider>
        <Screen.Header />
      </Screen.ScreenScrollContextProvider>,
      { left: 30, right: 84 }
    )

    expect(StyleSheet.flatten(screen.root?.props.style)).toMatchObject({
      paddingLeft: 50,
      paddingRight: 104,
    })
  })
})

describe("FloatingHeader", () => {
  it("floats between the left and right safe areas", async () => {
    await renderWithInsets(<Screen.FloatingHeader />, { left: 30, right: 84 })

    expect(StyleSheet.flatten(screen.root?.props.style)).toMatchObject({ left: 30, right: 84 })
  })
})
