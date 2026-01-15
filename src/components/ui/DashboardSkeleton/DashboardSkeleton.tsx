/**
 * Dashboard Skeleton
 * Loading fallback for lazy-loaded dashboard components
 * 
 * Single Responsibility: Only displays loading skeleton
 */

import React from 'react';
import styles from './DashboardSkeleton.module.css';

export default function DashboardSkeleton() {
  return (
    <div className={styles.skeletonWrapper}>
      {/* Detail Panel Skeleton */}
      <div className={styles.detailSkeleton}>
        <div className={styles.imageSkeleton} />
        <div className={styles.infoSkeleton}>
          <div className={styles.titleSkeleton} />
          <div className={styles.lineSkeleton} />
          <div className={styles.lineSkeleton} />
          <div className={styles.lineSkeleton} />
        </div>
      </div>

      {/* List Panel Skeleton */}
      <div className={styles.listSkeleton}>
        <div className={styles.searchSkeleton} />
        <div className={styles.cardGrid}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.cardSkeleton}>
              <div className={styles.cardImageSkeleton} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
