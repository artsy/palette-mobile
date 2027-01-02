import { Dimensions } from "react-native"
import { Tabs as BaseTabs } from "react-native-collapsible-tab-view"
import { SafeAreaInsetsContext } from "react-native-safe-area-context"
import { TabsContainer } from "./TabsContainer"
import { ScreenDimensionsProvider } from "../../utils/hooks"
import { renderWithWrappers } from "../../utils/tests/renderWithWrappers"
import { Screen } from "../Screen"

jest.mock("react-native-collapsible-tab-view", () => ({ Tabs: { Container: jest.fn(() => null) } }))

describe("TabsContainer", () => {
  it("is as wide as the room between the left and right safe areas", async () => {
    await renderWithWrappers(
      <SafeAreaInsetsContext.Provider value={{ top: 0, bottom: 0, left: 30, right: 84 }}>
        <ScreenDimensionsProvider>
          <Screen>
            <TabsContainer>{[]}</TabsContainer>
          </Screen>
        </ScreenDimensionsProvider>
      </SafeAreaInsetsContext.Provider>
    )

    expect(BaseTabs.Container).toHaveBeenLastCalledWith(
      expect.objectContaining({ width: Dimensions.get("window").width - 30 - 84 }),
      undefined
    )
  })

  it("leaves the width to the container when there is no ScreenDimensionsProvider", async () => {
    await renderWithWrappers(<TabsContainer>{[]}</TabsContainer>)

    expect(BaseTabs.Container).toHaveBeenLastCalledWith(
      expect.objectContaining({ width: undefined }),
      undefined
    )
  })
})
