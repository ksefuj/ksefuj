import {
  Field,
  FieldTable,
  Info,
  MdxTable,
  Question,
  Tip,
  Warning,
  XmlExample,
} from "./mdx-components";
import { ExternalLink } from "./external-link";
import { ExpertComment } from "./expert-comment";
import { Screenshot } from "./screenshot";
import { Source } from "./source";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const mdxComponents: Record<string, any> = {
  a: ExternalLink,
  table: MdxTable,
  Source,
  Screenshot,
  ExpertComment,
  Warning,
  Info,
  Tip,
  Question,
  XmlExample,
  FieldTable,
  Field,
};
