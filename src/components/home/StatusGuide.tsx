import Box from "@mui/material/Box";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CONDITIONS } from "@/constants/conditions";
import { usePreferences } from "@/hooks/usePreferences";
import PanelTitle from "@/components/layout/PanelTitle";
import { Panel } from "@/components/layout/LayoutStyles";
import { ConditionIcon, GuideItem, Summary } from "./StatusGuideStyles";

export default function StatusGuide() {
  const { messages } = usePreferences();

  return (
    <Panel variant="outlined">
      <Stack spacing={1.5}>
        <PanelTitle Icon={InfoOutlined} title={messages.guide} />
        <Box>
          {CONDITIONS.map(({ code, Icon }) => (
            <GuideItem key={code} square disableGutters elevation={0}>
              <Summary
                id={`status-${code}`}
                aria-controls={`description-${code}`}
                expandIcon={<ExpandMoreRounded />}
              >
                <ConditionIcon code={code}>
                  <Icon fontSize="small" />
                </ConditionIcon>
                <Typography variant="subtitle2" component="span">
                  {messages.conditions[code].label}
                </Typography>
              </Summary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary">
                  {messages.conditions[code].detail}
                </Typography>
              </AccordionDetails>
            </GuideItem>
          ))}
        </Box>
      </Stack>
    </Panel>
  );
}
