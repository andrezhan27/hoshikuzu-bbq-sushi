"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { Localized } from "@/lib/content";
import { menuCopy } from "@/lib/menu";

type CategoryLink = { id: string; name: Localized };
type CategoryGroup = CategoryLink & { categories: CategoryLink[] };

export function MenuNavigation({ groups }: { groups: CategoryGroup[] }) {
  const { language } = useLanguage();
  const categories = useMemo(
    () => groups.flatMap((group) => group.categories.map((category) => ({ ...category, groupId: group.id }))),
    [groups],
  );
  const firstCategory = categories[0];
  const [activeId, setActiveId] = useState(firstCategory.id);
  const [openGroup, setOpenGroup] = useState<string | null>(firstCategory.groupId);
  const active = useRef(firstCategory.id);
  const pendingJump = useRef<string | null>(null);
  const settleTimer = useRef(0);

  const activate = useCallback((id: string, reveal = false) => {
    if (active.current === id && !reveal) return;
    const category = categories.find((entry) => entry.id === id);
    if (!category) return;

    active.current = id;
    setActiveId(id);
    setOpenGroup(category.groupId);
  }, [categories]);

  useEffect(() => {
    const sections = categories.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    if (!sections.length) return;

    let scrollFrame = 0;
    let locationFrame = 0;

    function updateActive() {
      scrollFrame = 0;
      const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop);

      // Hold the requested highlight until the destination clears the sticky controls.
      if (pendingJump.current) {
        const target = document.getElementById(pendingJump.current);
        if (target && Math.abs(target.getBoundingClientRect().top - offset) > 2) return;
        pendingJump.current = null;
      }

      const category = sections.findLast((section) => section.getBoundingClientRect().top <= offset + 8);
      activate((category ?? sections[0]).id);
    }

    function queueUpdate() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActive);
    }

    function settleJump() {
      pendingJump.current = null;
      window.clearTimeout(settleTimer.current);
      queueUpdate();
    }

    function onScroll() {
      if (pendingJump.current) {
        window.clearTimeout(settleTimer.current);
        settleTimer.current = window.setTimeout(settleJump, 180);
      }
      queueUpdate();
    }

    function syncLocation() {
      cancelAnimationFrame(locationFrame);
      locationFrame = requestAnimationFrame(() => {
        settleJump();
        const target = sections.find((section) => `#${section.id}` === location.hash);
        if (!target) return;

        target.scrollIntoView({ block: "start", behavior: "instant" });
        if (sections.some((section) => section === document.activeElement)) {
          target.focus({ preventScroll: true });
        }
        activate(target.id, true);
      });
    }

    function interruptJump() {
      if (pendingJump.current) settleJump();
    }

    syncLocation();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", settleJump);
    window.addEventListener("resize", queueUpdate);
    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("wheel", interruptJump, { passive: true });
    window.addEventListener("touchstart", interruptJump, { passive: true });
    return () => {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(locationFrame);
      window.clearTimeout(settleTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", settleJump);
      window.removeEventListener("resize", queueUpdate);
      window.removeEventListener("hashchange", syncLocation);
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("wheel", interruptJump);
      window.removeEventListener("touchstart", interruptJump);
    };
  }, [activate, categories]);

  function jumpTo(id: string, moveFocus: boolean) {
    const section = document.getElementById(id);
    if (!section) return;
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);

    activate(id, true);
    pendingJump.current = id;
    if (moveFocus) section.focus({ preventScroll: true });
    section.scrollIntoView({ block: "start", behavior: "auto" });

    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      pendingJump.current = null;
    }, 180);
  }

  function followCategory(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    jumpTo(id, true);
  }

  return (
    <>
      <nav className="menu-sidebar" aria-label={menuCopy.explore[language]}>
        <p className="menu-kicker">{menuCopy.explore[language]}</p>
        {groups.map((group) => {
          const expanded = openGroup === group.id;
          const groupListId = `menu-group-${group.id}`;

          return (
            <div className="menu-nav-group" key={group.id}>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={groupListId}
                onClick={() => setOpenGroup(expanded ? null : group.id)}
              >
                {group.name[language]}
                <ChevronDown size={16} strokeWidth={1.6} aria-hidden />
              </button>
              <ul id={groupListId} hidden={!expanded}>
                {group.categories.map((category) => (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      aria-current={activeId === category.id ? "location" : undefined}
                      onClick={(event) => followCategory(event, category.id)}
                    >
                      {category.name[language]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>
      <div className="menu-picker">
        <label className="menu-kicker" htmlFor="menu-category">{menuCopy.explore[language]}</label>
        <div className="menu-select-wrap">
          <select id="menu-category" value={activeId} onChange={(event) => jumpTo(event.target.value, false)}>
            {groups.map((group) => (
              <optgroup key={group.id} label={group.name[language]}>
                {group.categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name[language]}</option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown size={17} strokeWidth={1.6} aria-hidden />
        </div>
      </div>
    </>
  );
}
