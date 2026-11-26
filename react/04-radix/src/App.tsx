import { AlertDialog, Avatar, Badge, Box, Button, Callout, Card, Checkbox, Code, Container, Dialog, DropdownMenu, Flex, Grid, Heading, IconButton, Kbd, Progress, Section, SegmentedControl, Select, Separator, Slider, Switch, Table, Tabs, Text, TextArea, TextField, Theme, Tooltip } from "@radix-ui/themes"
import { MdLiveHelp } from "react-icons/md";
import { useState } from "react";

export const App = () => {
  const [appearance, setAppearance] = useState<"light" | "dark">("light");
  const [role, setRole] = useState("student");
  const [notifications, setNotifications] = useState(true);
  const [progress, setProgress] = useState(25);
  const [bio, setBio] = useState("Building accessible React apps with Radix Themes.");

  return (
    <Theme appearance={appearance}>
      <Container minHeight="100vh" p="4" size="3">
        <Section size="2">
          <Flex align="center" gap="3" justify="between" wrap="wrap">
            <Flex align="center" gap="3">
              <Avatar fallback="OQ" radius="full" size="3" />
              <Box>
                <Heading size="6">Radix Themes Component Showcase</Heading>
                <Text color="gray" size="2">
                  Interactive demo of layout, typography, form controls, overlays and data display
                </Text>
              </Box>
            </Flex>
          </Flex>
          <Flex align="center" gap="3">
            <SegmentedControl.Root onValueChange={(val) => setAppearance(val as "light" | "dark")} value={appearance}>
              <SegmentedControl.Item value="light">Light</SegmentedControl.Item>
              <SegmentedControl.Item value="dark">Dark</SegmentedControl.Item>
            </SegmentedControl.Root>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                <Button variant="soft">
                  Actions <DropdownMenu.TriggerIcon />
                </Button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content>
                <DropdownMenu.Item shortcut="⌘ E">Edit Profile</DropdownMenu.Item>
                <DropdownMenu.Item shortcut="⌘ D">Duplicate</DropdownMenu.Item>
                <DropdownMenu.Separator />
                <DropdownMenu.Item color="red">Sign Out</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Flex>
        </Section>
        <Callout.Root mb="5">
          <Callout.Text>
            Press <Kbd>Tab</Kbd> and <Kbd>Enter</Kbd> or <Kbd>Esc</Kbd> to test built-in keyboard navigation and focus management across all
            components.
          </Callout.Text>
        </Callout.Root>
        <Tabs.Root defaultValue="forms">
          <Tabs.List>
            <Tabs.Trigger value="forms">Forms & Inputs</Tabs.Trigger>
            <Tabs.Trigger value="data">Tables & Feedback</Tabs.Trigger>
            <Tabs.Trigger value="overlays">Dialogs & Tooltips</Tabs.Trigger>
          </Tabs.List>
          <Box pt="4">
            <Tabs.Content value="forms">
              <Grid columns={{ initial: "1", sm: "2" }} gap="4">
                <Card size="3">
                  <Flex direction="column" gap="3">
                    <Heading size="4">Profile Details</Heading>
                    <Text color="gray" size="2">
                      Standard text inputs and selection controls.
                    </Text>
                    <label>
                      <Text as="div" mb="1" size="2" weight="bold">
                        Full Name
                      </Text>
                      <TextField.Root defaultValue="Alex Rivera" placeholder="Enter your name..." />
                    </label>
                    <label>
                      <Text as="div" mb="1" size="2" weight="bold">
                        Role
                      </Text>
                      <Select.Root onValueChange={setRole} value={role}>
                        <Select.Trigger />
                        <Select.Content>
                          <Select.Item value="student">Student</Select.Item>
                          <Select.Item value="teacher">Teacher</Select.Item>
                          <Select.Item value="admin">Administrator</Select.Item>
                        </Select.Content>
                      </Select.Root>
                    </label>
                    <label>
                      <Text as="div" mb="1" size="2" weight="bold">
                        Bio
                      </Text>
                      <TextArea onChange={(e) => setBio(e.target.value)} value={bio} />
                    </label>
                  </Flex>
                </Card>
                <Card size="3">
                  <Flex direction="column" gap="4">
                    <Heading size="4">Preferences & Toggles</Heading>
                    <Flex align="center" justify="between">
                      <Box>
                        <Text as="div" size="2" weight="bold">
                          Email Notifications
                        </Text>
                        <Text as="div" color="gray" size="1">
                          Receive updates on project activity
                        </Text>
                      </Box>
                      <Switch checked={notifications} onCheckedChange={setNotifications} />
                    </Flex>
                    <Separator size="4" />
                    <Flex direction="column" gap="2">
                      <Text as="label" size="2">
                        <Flex align="center" gap="2">
                          <Checkbox defaultChecked /> Enable keyboard shortcuts
                        </Flex>
                      </Text>
                      <Text as="label" size="2">
                        <Flex align="center" gap="2">
                          <Checkbox /> Auto-save drafts
                        </Flex>
                      </Text>
                    </Flex>
                    <Separator size="4" />
                    <Box>
                      <Flex justify="between" mb="2">
                        <Text size="2" weight="bold">
                          Completion Target
                        </Text>
                        <Code>{progress}%</Code>
                      </Flex>
                      <Slider max={100} onValueChange={(vals) => setProgress(vals[0])} step={5} value={[progress]} />
                    </Box>
                  </Flex>
                </Card>
              </Grid>
            </Tabs.Content>
            <Tabs.Content value="data">
              <Card size="3">
                <Flex direction="column" gap="4">
                  <Flex align="center" justify="between">
                    <Heading size="4">Course Roster</Heading>
                    <Badge color="green" variant="soft">
                      Active Term
                    </Badge>
                  </Flex>
                  <Box>
                    <Text as="div" color="gray" mb="1" size="2">
                      Overall Module Progress ({progress}%)
                    </Text>
                    <Progress value={progress} />
                  </Box>
                  <Table.Root variant="surface">
                    <Table.Header>
                      <Table.Row>
                        <Table.ColumnHeaderCell>Student</Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell>Focus Area</Table.ColumnHeaderCell>
                        <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                      </Table.Row>
                    </Table.Header>
                    <Table.Body>
                      <Table.Row>
                        <Table.RowHeaderCell>Maya Lin</Table.RowHeaderCell>
                        <Table.Cell>Accessibility & ARIA</Table.Cell>
                        <Table.Cell>
                          <Badge color="green">Completed</Badge>
                        </Table.Cell>
                      </Table.Row>
                      <Table.Row>
                        <Table.RowHeaderCell>Jordan Patel</Table.RowHeaderCell>
                        <Table.Cell>State Management</Table.Cell>
                        <Table.Cell>
                          <Badge color="amber">In Progress</Badge>
                        </Table.Cell>
                      </Table.Row>
                      <Table.Row>
                        <Table.RowHeaderCell>Samira Vance</Table.RowHeaderCell>
                        <Table.Cell>Design Tokens</Table.Cell>
                        <Table.Cell>
                          <Badge color="gray">Not Started</Badge>
                        </Table.Cell>
                      </Table.Row>
                    </Table.Body>
                  </Table.Root>
                </Flex>
              </Card>
            </Tabs.Content>
            <Tabs.Content value="overlays">
              <Card size="3">
                <Flex direction="column" gap="4">
                  <Heading size="4">Interactive Overlays</Heading>
                  <Text color="gray" size="2">
                    Overlays automatically trap focus, manage scroll locking, and restore focus on close.
                  </Text>
                  <Flex align="center" gap="3" wrap="wrap">
                    <Dialog.Root>
                      <Dialog.Trigger>
                        <Button>Edit Settings (Dialog)</Button>
                      </Dialog.Trigger>
                      <Dialog.Content maxWidth="450px">
                        <Dialog.Title>Edit Workspace</Dialog.Title>
                        <Dialog.Description mb="4" size="2">
                          Make changes to your workspace configuration here.
                        </Dialog.Description>
                        <Flex direction="column" gap="3">
                          <TextField.Root defaultValue="CS4U Web Architecture" />
                        </Flex>
                        <Flex gap="3" justify="end" mt="4">
                          <Dialog.Close>
                            <Button color="gray" variant="soft">
                              Cancel
                            </Button>
                          </Dialog.Close>
                          <Dialog.Close>
                            <Button>Save</Button>
                          </Dialog.Close>
                        </Flex>
                      </Dialog.Content>
                    </Dialog.Root>
                    <AlertDialog.Root>
                      <AlertDialog.Trigger>
                        <Button color="red" variant="soft">
                          Reset Data (Alert Dialog)
                        </Button>
                      </AlertDialog.Trigger>
                      <AlertDialog.Content maxWidth="450px">
                        <AlertDialog.Title>Reset All Progress?</AlertDialog.Title>
                        <AlertDialog.Description size="2">
                          Unlike a standard Dialog, an Alert Dialog requires explicit confirmation and cannot be dismissed by clicking
                          outside.
                        </AlertDialog.Description>
                        <Flex gap="3" justify="end" mt="4">
                          <AlertDialog.Cancel>
                            <Button color="gray" variant="soft">
                              Cancel
                            </Button>
                          </AlertDialog.Cancel>
                          <AlertDialog.Action>
                            <Button color="red" variant="solid">
                              Confirm Reset
                            </Button>
                          </AlertDialog.Action>
                        </Flex>
                      </AlertDialog.Content>
                    </AlertDialog.Root>
                    <Tooltip content="IconButtons require an aria-label for screen readers">
                      <IconButton aria-label="Help information" variant="outline">
                        <MdLiveHelp size={25} />
                      </IconButton>
                    </Tooltip>
                  </Flex>
                </Flex>
              </Card>
            </Tabs.Content>
          </Box>
        </Tabs.Root>
        <Card mt="5" size="3">
          <Flex direction="column" gap="3">
            <Flex align="center" justify="between">
              <Heading size="4">Live State Inspector</Heading>
              <Badge variant="soft">React useState</Badge>
            </Flex>
            <Text color="gray" size="2">
              Current component state values bound to Radix Themes controls.
            </Text>
            <Box asChild>
              <Code style={{ whiteSpace: "pre-wrap" }} variant="ghost">
                {JSON.stringify({ appearance, bio, notifications, progress, role }, null, 2)}
              </Code>
            </Box>
          </Flex>
        </Card>
      </Container>
    </Theme>
  )
}

