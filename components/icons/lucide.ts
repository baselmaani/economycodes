/**
 * The lucide icons the public site uses, rendered as plain <svg> on the
 * server (lucide-react renders every icon through a client component, which
 * puts each one in the RSC payload as a client reference to hydrate). The
 * path data still comes from lucide-react, so an update there updates these.
 *
 * To add an icon: import its `__iconNode` from the file lucide-react's
 * dist/esm/lucide-react.mjs maps its name to, and wrap it in createIcon.
 */
import { createIcon } from "./create-icon";

import { __iconNode as appWindowNode } from "lucide-react/dist/esm/icons/app-window.mjs";
import { __iconNode as arrowDownNode } from "lucide-react/dist/esm/icons/arrow-down.mjs";
import { __iconNode as arrowRightNode } from "lucide-react/dist/esm/icons/arrow-right.mjs";
import { __iconNode as awardNode } from "lucide-react/dist/esm/icons/award.mjs";
import { __iconNode as badgeCheckNode } from "lucide-react/dist/esm/icons/badge-check.mjs";
import { __iconNode as bookOpenNode } from "lucide-react/dist/esm/icons/book-open.mjs";
import { __iconNode as bookOpenCheckNode } from "lucide-react/dist/esm/icons/book-open-check.mjs";
import { __iconNode as botNode } from "lucide-react/dist/esm/icons/bot.mjs";
import { __iconNode as briefcaseNode } from "lucide-react/dist/esm/icons/briefcase.mjs";
import { __iconNode as building2Node } from "lucide-react/dist/esm/icons/building-2.mjs";
import { __iconNode as calculatorNode } from "lucide-react/dist/esm/icons/calculator.mjs";
import { __iconNode as calendarNode } from "lucide-react/dist/esm/icons/calendar.mjs";
import { __iconNode as carNode } from "lucide-react/dist/esm/icons/car.mjs";
import { __iconNode as chartColumnNode } from "lucide-react/dist/esm/icons/chart-column.mjs";
import { __iconNode as chartLineNode } from "lucide-react/dist/esm/icons/chart-line.mjs";
import { __iconNode as checkNode } from "lucide-react/dist/esm/icons/check.mjs";
import { __iconNode as chevronDownNode } from "lucide-react/dist/esm/icons/chevron-down.mjs";
import { __iconNode as chevronRightNode } from "lucide-react/dist/esm/icons/chevron-right.mjs";
import { __iconNode as circleCheckNode } from "lucide-react/dist/esm/icons/circle-check.mjs";
import { __iconNode as clipboardCheckNode } from "lucide-react/dist/esm/icons/clipboard-check.mjs";
import { __iconNode as clockNode } from "lucide-react/dist/esm/icons/clock.mjs";
import { __iconNode as codeXmlNode } from "lucide-react/dist/esm/icons/code-xml.mjs";
import { __iconNode as coinsNode } from "lucide-react/dist/esm/icons/coins.mjs";
import { __iconNode as earthNode } from "lucide-react/dist/esm/icons/earth.mjs";
import { __iconNode as expandNode } from "lucide-react/dist/esm/icons/expand.mjs";
import { __iconNode as fileCheckCornerNode } from "lucide-react/dist/esm/icons/file-check-corner.mjs";
import { __iconNode as filePenLineNode } from "lucide-react/dist/esm/icons/file-pen-line.mjs";
import { __iconNode as fileTextNode } from "lucide-react/dist/esm/icons/file-text.mjs";
import { __iconNode as receiptTextNode } from "lucide-react/dist/esm/icons/receipt-text.mjs";
import { __iconNode as globeNode } from "lucide-react/dist/esm/icons/globe.mjs";
import { __iconNode as handshakeNode } from "lucide-react/dist/esm/icons/handshake.mjs";
import { __iconNode as heartHandshakeNode } from "lucide-react/dist/esm/icons/heart-handshake.mjs";
import { __iconNode as houseNode } from "lucide-react/dist/esm/icons/house.mjs";
import { __iconNode as infoNode } from "lucide-react/dist/esm/icons/info.mjs";
import { __iconNode as landmarkNode } from "lucide-react/dist/esm/icons/landmark.mjs";
import { __iconNode as languagesNode } from "lucide-react/dist/esm/icons/languages.mjs";
import { __iconNode as layersNode } from "lucide-react/dist/esm/icons/layers.mjs";
import { __iconNode as layoutDashboardNode } from "lucide-react/dist/esm/icons/layout-dashboard.mjs";
import { __iconNode as lightbulbNode } from "lucide-react/dist/esm/icons/lightbulb.mjs";
import { __iconNode as loaderCircleNode } from "lucide-react/dist/esm/icons/loader-circle.mjs";
import { __iconNode as lockNode } from "lucide-react/dist/esm/icons/lock.mjs";
import { __iconNode as logInNode } from "lucide-react/dist/esm/icons/log-in.mjs";
import { __iconNode as mailNode } from "lucide-react/dist/esm/icons/mail.mjs";
import { __iconNode as externalLinkNode } from "lucide-react/dist/esm/icons/external-link.mjs";
import { __iconNode as mapPinNode } from "lucide-react/dist/esm/icons/map-pin.mjs";
import { __iconNode as megaphoneNode } from "lucide-react/dist/esm/icons/megaphone.mjs";
import { __iconNode as menuNode } from "lucide-react/dist/esm/icons/menu.mjs";
import { __iconNode as messageCircleNode } from "lucide-react/dist/esm/icons/message-circle.mjs";
import { __iconNode as messageSquareTextNode } from "lucide-react/dist/esm/icons/message-square-text.mjs";
import { __iconNode as messagesSquareNode } from "lucide-react/dist/esm/icons/messages-square.mjs";
import { __iconNode as monitorSmartphoneNode } from "lucide-react/dist/esm/icons/monitor-smartphone.mjs";
import { __iconNode as mousePointerClickNode } from "lucide-react/dist/esm/icons/mouse-pointer-click.mjs";
import { __iconNode as penToolNode } from "lucide-react/dist/esm/icons/pen-tool.mjs";
import { __iconNode as phoneNode } from "lucide-react/dist/esm/icons/phone.mjs";
import { __iconNode as piggyBankNode } from "lucide-react/dist/esm/icons/piggy-bank.mjs";
import { __iconNode as plugZapNode } from "lucide-react/dist/esm/icons/plug-zap.mjs";
import { __iconNode as rocketNode } from "lucide-react/dist/esm/icons/rocket.mjs";
import { __iconNode as scaleNode } from "lucide-react/dist/esm/icons/scale.mjs";
import { __iconNode as searchNode } from "lucide-react/dist/esm/icons/search.mjs";
import { __iconNode as sendNode } from "lucide-react/dist/esm/icons/send.mjs";
import { __iconNode as share2Node } from "lucide-react/dist/esm/icons/share-2.mjs";
import { __iconNode as shieldCheckNode } from "lucide-react/dist/esm/icons/shield-check.mjs";
import { __iconNode as smartphoneNode } from "lucide-react/dist/esm/icons/smartphone.mjs";
import { __iconNode as sparklesNode } from "lucide-react/dist/esm/icons/sparkles.mjs";
import { __iconNode as starNode } from "lucide-react/dist/esm/icons/star.mjs";
import { __iconNode as targetNode } from "lucide-react/dist/esm/icons/target.mjs";
import { __iconNode as trendingUpNode } from "lucide-react/dist/esm/icons/trending-up.mjs";
import { __iconNode as userCheckNode } from "lucide-react/dist/esm/icons/user-check.mjs";
import { __iconNode as userRoundNode } from "lucide-react/dist/esm/icons/user-round.mjs";
import { __iconNode as usersNode } from "lucide-react/dist/esm/icons/users.mjs";
import { __iconNode as usersRoundNode } from "lucide-react/dist/esm/icons/users-round.mjs";
import { __iconNode as walletNode } from "lucide-react/dist/esm/icons/wallet.mjs";
import { __iconNode as workflowNode } from "lucide-react/dist/esm/icons/workflow.mjs";
import { __iconNode as wrenchNode } from "lucide-react/dist/esm/icons/wrench.mjs";
import { __iconNode as xNode } from "lucide-react/dist/esm/icons/x.mjs";

export const AppWindow = createIcon("AppWindow", appWindowNode);
export const ArrowDown = createIcon("ArrowDown", arrowDownNode);
export const ArrowRight = createIcon("ArrowRight", arrowRightNode);
export const Award = createIcon("Award", awardNode);
export const BadgeCheck = createIcon("BadgeCheck", badgeCheckNode);
export const BarChart3 = createIcon("BarChart3", chartColumnNode);
export const BookOpen = createIcon("BookOpen", bookOpenNode);
export const BookOpenCheck = createIcon("BookOpenCheck", bookOpenCheckNode);
export const Bot = createIcon("Bot", botNode);
export const Briefcase = createIcon("Briefcase", briefcaseNode);
export const Building2 = createIcon("Building2", building2Node);
export const Calculator = createIcon("Calculator", calculatorNode);
export const Calendar = createIcon("Calendar", calendarNode);
export const Car = createIcon("Car", carNode);
export const CheckCircle2 = createIcon("CheckCircle2", circleCheckNode);
export const CheckIcon = createIcon("CheckIcon", checkNode);
export const ChevronDown = createIcon("ChevronDown", chevronDownNode);
export const ChevronDownIcon = createIcon("ChevronDownIcon", chevronDownNode);
export const ChevronRight = createIcon("ChevronRight", chevronRightNode);
export const ChevronRightIcon = createIcon(
  "ChevronRightIcon",
  chevronRightNode,
);
export const ClipboardCheck = createIcon("ClipboardCheck", clipboardCheckNode);
export const Clock = createIcon("Clock", clockNode);
export const Code2 = createIcon("Code2", codeXmlNode);
export const Coins = createIcon("Coins", coinsNode);
export const Expand = createIcon("Expand", expandNode);
export const FileCheck2 = createIcon("FileCheck2", fileCheckCornerNode);
export const FileSignature = createIcon("FileSignature", filePenLineNode);
export const FileText = createIcon("FileText", fileTextNode);
export const ReceiptText = createIcon("ReceiptText", receiptTextNode);
export const Globe = createIcon("Globe", globeNode);
export const Globe2 = createIcon("Globe2", earthNode);
export const Handshake = createIcon("Handshake", handshakeNode);
export const HeartHandshake = createIcon("HeartHandshake", heartHandshakeNode);
export const Home = createIcon("Home", houseNode);
export const Info = createIcon("Info", infoNode);
export const Landmark = createIcon("Landmark", landmarkNode);
export const Languages = createIcon("Languages", languagesNode);
export const Layers = createIcon("Layers", layersNode);
export const LayoutDashboard = createIcon(
  "LayoutDashboard",
  layoutDashboardNode,
);
export const Lightbulb = createIcon("Lightbulb", lightbulbNode);
export const LineChart = createIcon("LineChart", chartLineNode);
export const Loader2 = createIcon("Loader2", loaderCircleNode);
export const Lock = createIcon("Lock", lockNode);
export const LogIn = createIcon("LogIn", logInNode);
export const Mail = createIcon("Mail", mailNode);
export const ExternalLink = createIcon("ExternalLink", externalLinkNode);
export const MapPin = createIcon("MapPin", mapPinNode);
export const Megaphone = createIcon("Megaphone", megaphoneNode);
export const Menu = createIcon("Menu", menuNode);
export const MessageCircle = createIcon("MessageCircle", messageCircleNode);
export const MessageSquareText = createIcon(
  "MessageSquareText",
  messageSquareTextNode,
);
export const MessagesSquare = createIcon("MessagesSquare", messagesSquareNode);
export const MonitorSmartphone = createIcon(
  "MonitorSmartphone",
  monitorSmartphoneNode,
);
export const MousePointerClick = createIcon(
  "MousePointerClick",
  mousePointerClickNode,
);
export const PenTool = createIcon("PenTool", penToolNode);
export const Phone = createIcon("Phone", phoneNode);
export const PiggyBank = createIcon("PiggyBank", piggyBankNode);
export const PlugZap = createIcon("PlugZap", plugZapNode);
export const Rocket = createIcon("Rocket", rocketNode);
export const Scale = createIcon("Scale", scaleNode);
export const Search = createIcon("Search", searchNode);
export const Send = createIcon("Send", sendNode);
export const Share2 = createIcon("Share2", share2Node);
export const ShieldCheck = createIcon("ShieldCheck", shieldCheckNode);
export const Smartphone = createIcon("Smartphone", smartphoneNode);
export const Sparkles = createIcon("Sparkles", sparklesNode);
export const Star = createIcon("Star", starNode);
export const Target = createIcon("Target", targetNode);
export const TrendingUp = createIcon("TrendingUp", trendingUpNode);
export const UserCheck = createIcon("UserCheck", userCheckNode);
export const UserRound = createIcon("UserRound", userRoundNode);
export const Users = createIcon("Users", usersNode);
export const Users2 = createIcon("Users2", usersRoundNode);
export const Wallet = createIcon("Wallet", walletNode);
export const Workflow = createIcon("Workflow", workflowNode);
export const Wrench = createIcon("Wrench", wrenchNode);
export const XIcon = createIcon("XIcon", xNode);
