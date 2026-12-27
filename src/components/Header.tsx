"use client";

import { usePathname } from "next/navigation";
import { Fade, Line, Row, ToggleButton } from "@once-ui-system/core";
import { blog, cv, display, projects, routes } from "@/resources";
import { ThemeToggle } from "@/components/ThemeToggle";
import styles from "@/components/Header.module.scss";

export function Header() {
  const pathname = usePathname() ?? "";

  return (
    <>
      <Fade
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="104"
        zIndex={9}
        style={{ pointerEvents: "none" }}
      />
      <Row
        fitHeight
        className={styles.position}
        position="fixed"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
      >
        <Row
          className={styles.capsule}
          background="page"
          border="neutral-alpha-weak"
          shadow="l"
          horizontal="center"
          zIndex={1}
        >
          <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
            {routes["/"] && (
              <>
                <Row s={{ hide: true }}>
                  <ToggleButton
                    prefixIcon="person"
                    href="/"
                    label={cv.label}
                    selected={pathname === "/"}
                  />
                </Row>
                <Row hide s={{ hide: false }}>
                  <ToggleButton
                    aria-label={cv.label}
                    prefixIcon="person"
                    href="/"
                    selected={pathname === "/"}
                  />
                </Row>
              </>
            )}
            {routes["/projects"] && (
              <>
                <Row s={{ hide: true }}>
                  <ToggleButton
                    prefixIcon="grid"
                    href="/projects"
                    label={projects.label}
                    selected={pathname.startsWith("/projects")}
                  />
                </Row>
                <Row hide s={{ hide: false }}>
                  <ToggleButton
                    aria-label={projects.label}
                    prefixIcon="grid"
                    href="/projects"
                    selected={pathname.startsWith("/projects")}
                  />
                </Row>
              </>
            )}
            {routes["/blog"] && (
              <>
                <Row s={{ hide: true }}>
                  <ToggleButton
                    prefixIcon="book"
                    href="/blog"
                    label={blog.label}
                    selected={pathname.startsWith("/blog")}
                  />
                </Row>
                <Row hide s={{ hide: false }}>
                  <ToggleButton
                    aria-label={blog.label}
                    prefixIcon="book"
                    href="/blog"
                    selected={pathname.startsWith("/blog")}
                  />
                </Row>
              </>
            )}
            {display.themeSwitcher && (
              <>
                <Line background="neutral-alpha-medium" vert maxHeight="24" />
                <ThemeToggle />
              </>
            )}
          </Row>
        </Row>
      </Row>
    </>
  );
}
