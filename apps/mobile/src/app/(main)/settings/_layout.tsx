import { Text } from "@/components"
import { ThemedStyle } from "@/theme"
import { useAppTheme } from "@/utils/useAppTheme"
import { useSafeAreaInsetsStyle } from "@/utils/useSafeAreaInsetsStyle"
import { Stack, usePathname } from "expo-router"
import { Tabs, TabSlot, TabList, TabTrigger } from "expo-router/ui"
import { TextStyle, ViewStyle } from "react-native"

export default function SettingsLayout() {
  const { themed, theme } = useAppTheme()
  const insets = useSafeAreaInsetsStyle(["top"], "margin")

  const path = usePathname()

  console.log("Path:", path)

  return (
    <Tabs style={themed($tabStyle)}>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: theme.colors.background },
          title: "Settings",
          headerTitleStyle: { color: "white", fontWeight: "bold" },
          headerTitleAlign: "left",
          headerTintColor: theme.colors.text,
        }}
      />
      <TabList style={themed($tabListStyle)}>
        <TabTrigger
          name="account"
          href="/settings/account"
          style={{
            borderColor: path.includes("account") ? "white" : "transparent",
            borderBottomWidth: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
            flex: 1,
          }}
        >
          <Text style={themed($tabTextStyle)}>Account</Text>
        </TabTrigger>
        <TabTrigger
          name="preferences"
          href="/settings/preferences"
          style={{
            borderColor: path.includes("preferences") ? "white" : "transparent",
            borderBottomWidth: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
            flex: 1,
          }}
        >
          <Text style={themed($tabTextStyle)}>Preferences</Text>
        </TabTrigger>
        <TabTrigger
          name="payment"
          href="/settings/payment"
          style={{
            borderColor: path.includes("payment") ? "white" : "transparent",
            borderBottomWidth: 1,
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
            flex: 1,
          }}
        >
          <Text style={themed($tabTextStyle)}>Payment</Text>
        </TabTrigger>
      </TabList>
      <TabSlot detachInactiveScreens={false} />
    </Tabs>
  )
}

const $tabTextStyle: ThemedStyle<TextStyle> = ({ colors }) => ({
  color: colors.text,
})

const $tabStyle: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
  flex: 1,
})

const $tabListStyle: ThemedStyle<ViewStyle> = ({ colors }) => ({
  flexDirection: "row",
  justifyContent: "space-between",
  backgroundColor: colors.background,
  // marginTop: 24,
})
